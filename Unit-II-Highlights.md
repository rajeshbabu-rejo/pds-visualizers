# Unit II · Parallel Programming Models

**Parallel & Distributed Systems Visualizers · 24TU06MIC7**  
Dr. C Rajesh Babu, Associate Professor, Woxsen University

[Open Unit II](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-II.html) · [Both units](README.md)

Two students check in at once. Can you account for both updates, then verify all 44 rows of the class roster? Follow the count from shared memory to messages between processes.

Open a lab and select a part above the diagram. Use **Step** to inspect one event. **Play** stops at the end of each part. Choose **Next part** to continue.

| Lab | What to watch | Try this |
| --- | --- | --- |
| [11 · Shared data](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-II.html#shared-data) | Each check-in points to a class record in memory. | In **Find the record**, change **B checks in for** to **Tuesday • different session**. Which arrow moves? |
| [12 · Race conditions](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-II.html#race) | Two threads take turns reading, adding and writing. | In **Move the pause**, change **T1 steps before T2** from 1 to 3. What count does T2 read in each run? |
| [13 · Locks & mutexes](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-II.html#mutex) | Each worker checks an ID before updating the shared count. | In **Lock scope**, set **ID check** to 5 ms. How much time does T2 spend waiting in each design? |
| [14 · Semaphores & barriers](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-II.html#semaphore) | Three workers need database connections to save corrections. | In **Count permits**, change **Connections in pool** from 2 to 1. Which workers have to wait? |
| [15 · Deadlock & starvation](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-II.html#deadlock) | Two workers need locks on both the roster and its change history. | Compare **Circular wait** and **Lock order**. Which lock, if any, does T2 hold when it starts waiting? |
| [16 · Data & task parallelism](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-II.html#patterns) | One report needs a count of those present and a list of absences. | In **Split the tasks**, change **T2 scan per step** from **2 blocks** to **1 block**. When is the list ready relative to the count? |
| [17 · OpenMP](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-II.html#openmp) | Each thread contributes a subtotal to the class count. | In **Reduction**, set **Team size** to **2 threads**. When the subtotals appear, what total do you predict? |
| [18 · MPI messages](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-II.html#mpi) | A receiving process checks the details on an incoming message. | In **Match or wait**, switch **Rank 0 requests** from **Tag 8 instead of 7** to **All fields match**. What happens to the waiting process? |
| [19 · MPI collectives](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-II.html#collectives) | Four processes contribute their local counts to a class report. | Compare **Gather** and **Reduce** with **SUM**. What does rank 0 receive in each case? |
| [20 · Algorithm design](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-II.html#design) | Check both the finish time and how often each row contributes. | In **Audit the result**, pause where batches A and B meet. Which rows, if any, will be counted twice or skipped? |
