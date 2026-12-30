import { describe, expect, it } from "vitest";
import { availability, partitionFor, replicasOf, servingNode } from "@/lib/cluster";

const base = { nodes: 6, partitions: 12, replicationFactor: 2 };

describe("cluster model", () => {
  it("places replicas on consecutive distinct nodes", () => {
    expect(replicasOf(5, 6, 3)).toEqual([5, 0, 1]);
    expect(new Set(replicasOf(2, 6, 3)).size).toBe(3);
  });
  it("never uses more replicas than nodes", () => { expect(replicasOf(0, 2, 5)).toEqual([0, 1]); });
  it("rejects an empty cluster", () => { expect(() => replicasOf(0, 0, 1)).toThrow(RangeError); });
  it("is fully available with no failures", () => { expect(availability({ ...base, failed: new Set() })).toBe(1); });
  it("without replication, losing one node loses its partitions (2 of 12)", () => {
    expect(availability({ ...base, replicationFactor: 1, failed: new Set([0]) })).toBeCloseTo(10 / 12);
  });
  it("with replication factor 2, one failure loses nothing and traffic fails over", () => {
    const s = { ...base, failed: new Set([0]) };
    expect(availability(s)).toBe(1);
    expect(servingNode(0, s)).toBe(1);
  });
  it("loses exactly the partitions whose replicas are all down", () => {
    // RF=2: partition p lives on p%6 and (p+1)%6. Nodes 0 and 1 down -> only partitions 0 and 6 lose both copies.
    expect(availability({ ...base, failed: new Set([0, 1]) })).toBeCloseTo(10 / 12);
  });
  it("reports unavailable when every replica is down", () => {
    expect(servingNode(0, { ...base, failed: new Set([0, 1]) })).toBeNull();
  });
  it("hashes keys stably into range", () => {
    expect(partitionFor("order-1001", 12)).toBe(partitionFor("order-1001", 12));
    for (const k of ["a", "b", "order-1", ""]) { const p = partitionFor(k, 12); expect(p).toBeGreaterThanOrEqual(0); expect(p).toBeLessThan(12); }
  });
});

import { partitionStatus } from "@/lib/cluster";

describe("partition health (majority quorum)", () => {
  const s = (rf: number, failed: number[]) => ({ nodes: 6, partitions: 12, replicationFactor: rf, failed: new Set(failed) });
  it("is healthy when all replicas are up", () => { expect(partitionStatus(0, s(3, [])).health).toBe("healthy"); });
  it("RF3 with one replica down keeps a write quorum (degraded)", () => { expect(partitionStatus(0, s(3, [0])).health).toBe("degraded"); });
  it("RF3 with two replicas down is read-only (no majority)", () => { expect(partitionStatus(0, s(3, [0, 1])).health).toBe("read-only"); });
  it("RF3 with all replicas down is unavailable", () => { expect(partitionStatus(0, s(3, [0, 1, 2])).health).toBe("unavailable"); });
  it("RF2 needs both replicas for writes, so one loss is read-only", () => { expect(partitionStatus(0, s(2, [1])).health).toBe("read-only"); });
  it("RF1 has no redundancy: loss is unavailable", () => { expect(partitionStatus(0, s(1, [0])).health).toBe("unavailable"); });
  it("reports the leader as the first live replica", () => { expect(partitionStatus(0, s(3, [0])).leader).toBe(1); });
});
