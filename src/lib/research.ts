export const AREAS = [
  { name: 'Systems Programming', scope: 'Concurrency, memory, runtimes, Linux and networking.' },
  { name: 'Distributed Systems', scope: 'Replication, consensus, partitioning and consistency.' },
  { name: 'Performance Engineering', scope: 'Profiling, workload design, capacity and tail latency.' },
  { name: 'Data Systems', scope: 'Storage engines, databases and persistence.' },
];

export const QUESTIONS = [
  'How does software behave when concurrency, workload intensity, and latency increase?',
  'How do distributed systems maintain useful guarantees when participants fail?',
  'What are the trade-offs between throughput, tail latency, durability, and resource consumption?',
  'Which measurements can explain system behavior rather than merely describe it?',
];

/** Planned direction, not completed work. */
export const AGENDA = [
  { year: '2027', theme: 'Systems foundations', scope: 'Go, C, Linux, networking and performance experiments.' },
  { year: '2028', theme: 'Distributed systems', scope: 'Rust, storage, replication, consensus and data systems.' },
  { year: '2029', theme: 'Systems architecture', scope: 'Valkey research, production reliability and an integrated research prototype.' },
];
