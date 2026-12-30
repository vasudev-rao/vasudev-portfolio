/**
 * A deliberately small model of a partitioned, replicated key space, used by the Distributed Systems visualisation.
 * It illustrates placement and availability. It is not a model of any specific database and makes no performance claim.
 */
export interface ClusterState { nodes: number; partitions: number; replicationFactor: number; failed: ReadonlySet<number> }

/** Replica placement: partition p lives on nodes p, p+1, ... (mod nodes), the first being the leader. */
export function replicasOf(partition: number, nodes: number, replicationFactor: number): number[] {
  if (nodes < 1) throw new RangeError("nodes must be >= 1");
  const rf = Math.min(replicationFactor, nodes);
  return Array.from({ length: rf }, (_, i) => (partition + i) % nodes);
}

/** The node currently serving a partition: the first live replica in placement order, or null if all replicas are down. */
export function servingNode(partition: number, s: ClusterState): number | null {
  for (const n of replicasOf(partition, s.nodes, s.replicationFactor)) if (!s.failed.has(n)) return n;
  return null;
}

/** Fraction of partitions that still have at least one live replica. */
export function availability(s: ClusterState): number {
  let up = 0;
  for (let p = 0; p < s.partitions; p++) if (servingNode(p, s) !== null) up++;
  return s.partitions === 0 ? 1 : up / s.partitions;
}

/** Stable hash of a key to a partition (FNV-1a). */
export function partitionFor(key: string, partitions: number): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h % partitions;
}

export type PartitionHealth = "healthy" | "degraded" | "read-only" | "unavailable";
export interface PartitionStatus { partition: number; replicas: number[]; live: number; leader: number | null; health: PartitionHealth }

/**
 * Health of one partition assuming a majority-quorum write rule: writes need floor(rf/2)+1 live replicas, reads need one.
 *  healthy: every replica is up. degraded: some are down but a write quorum remains.
 *  read-only: a replica is up but a write quorum is lost. unavailable: no replica is up.
 * With replication factor 1 or 2 the quorum is the full replica set (1 or 2), so any loss makes the partition read-only or unavailable.
 */
export function partitionStatus(partition: number, s: ClusterState): PartitionStatus {
  const replicas = replicasOf(partition, s.nodes, s.replicationFactor);
  const live = replicas.filter((n) => !s.failed.has(n)).length;
  const quorum = Math.floor(replicas.length / 2) + 1;
  const health: PartitionHealth = live === replicas.length ? "healthy" : live >= quorum ? "degraded" : live > 0 ? "read-only" : "unavailable";
  return { partition, replicas, live, leader: servingNode(partition, s), health };
}
