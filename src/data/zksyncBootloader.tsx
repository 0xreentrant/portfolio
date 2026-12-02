function Diagram({ src, alt }: { src: string; alt: string }) {
  return (
    <figure>
      <img src={src} alt={alt} />
    </figure>
  )
}

export function ZksyncBootloaderBody() {
  return (
    <>
      <blockquote>
        <p>
          NOTE: This was performed during the last week of the Code4rena contest. While the time
          constraints prevented us from fully completing the endeavor, we plan to follow up
          post-contest.
        </p>
      </blockquote>
      <p>
        Remediations are included at the start of this document for pragmatic readers, and what
        follows is an analysis of the tooling available for the bootloader to be tested during an
        audit.
      </p>
      <p>
        To motivate this exploration, testing the bootloader was done with the intent of embodying
        the persona of a new hire attempting to build a testing suite for a niche aspect of the
        zkSync system. While the original intention was to build a fully functional test suite, the
        time allotted was too short to fully implement this vision.
      </p>
      <h2>Remediations</h2>
      <p>
        At the end of all this time, several suggestions were considered for the Matter Labs team
        to address:
      </p>
      <ol>
        <li>
          Provide an accessible, easy-to-update test suite, for the bootloader, to exercise both
          typical and edge-case transactions
        </li>
        <li>
          Add easy-to-access logging capability for further development, and auditing, of the
          bootloader
        </li>
        <li>
          Allow for accessible exploration of the bootloader memory throughout the execution of the
          bootloader
        </li>
      </ol>
      <h3>Possible test suite</h3>
      <p>
        For testing the bootloader, many kinds of scenarios can be formulated. The general
        structure of the scenarios is the execution of batches. In the case that a batch contains a
        multitude of transactions, there is possibility of the state machine - that is implied by
        the bootloader&apos;s code graph and memory - could provide opportunities for the invariants
        of the system to be violated.
      </p>
      <p>
        It would be valuable to create tests that exercise the bootloader in manners that
        demonstrate the invariants hold. High-level descriptions of invariants to test against
        attacks would be:
      </p>
      <ul>
        <li>escalate transaction type to privileged upgrade</li>
        <li>premature batch closure</li>
        <li>skipped transactions</li>
        <li>update batch data after closing</li>
        <li>incorrect gas calculations</li>
        <li>wrong tx.origin, msg.sender generated</li>
        <li>priorityQueue reordering</li>
        <li>general overwrite transaction data within batch</li>
      </ul>
      <h3>Logging capability</h3>
      <p>
        Put simply, providing easily accessible logging to the system through the test node would
        make exploration, development, and refactoring of the bootloader code a smoother process.
      </p>
      <h3>Exploring bootloader memory</h3>
      <p>
        Being able to peek into the memory of a running bootloader would be a powerful device.
        Possible methods could be - with no attempt to rank how difficult it would be to implement:
      </p>
      <ol>
        <li>
          Binary memory dumps: dump memory to files during execution so that a hex editor can be
          used to explore the data. Possible options could be to dump before or after each
          transaction, after a timeout, at every state change, etc.
        </li>
        <li>
          Provide a hook/file/endpoint for an external debugger to connect to: the canonical
          example is the Chrome webtools, which famously can connect to an external host to debug
          process on other devices. Likely there could be challenges in the control of the test
          node, pausing and resuming operation
        </li>
        <li>Include an internal debugger</li>
      </ol>
      <h2>Analyzing bootloader tooling</h2>
      <h3>Assessing testing criteria</h3>
      <p>
        A survey of the provided codebase was made for any files related to the operation of the
        bootloader internals. No testing suites were found to satisfy that criteria.
      </p>
      <p>
        While examining the code of the bootloader itself, it was clear that the structure of this
        subsystem was unsuited to run-of-the-mill testing. This typically involves interacting with
        explicit interfaces defined in the code, including externally visible functions and
        constructors. What was found is that the bootloader operates on memory loaded by the zkSync
        Era EVM (which we&apos;ll call &quot;zkEVM&quot; at times throughout this document).
        Additionally, there were no externally-visible functions, and no constructor.
      </p>
      <blockquote>
        <p>
          NOTE: In the scope of the zkSync Era codebase, it is clear that the bootloader was coded
          in Yul to take advantage of the increased control over the resulting compiled code&apos;s
          performance. The consequence here is that, for Yul, the limited tooling in the wider
          EVM-based ecosystem leaves a lot to be desired in terms of developer experience, including
          the ability to test and benchmark Yul codebases.
        </p>
      </blockquote>
      <p>At this point, there were two major and relatively obvious paths that could be taken:</p>
      <ol>
        <li>
          Existing tools could be used to load and manipulate the bootloader memory and its
          environment
        </li>
        <li>
          The bootloader could be modified to provide external interfaces and a constructor to be
          used in popular testing frameworks
        </li>
      </ol>
      <p>
        It was decided that controlling the execution environment would be the best bet. The main
        factors were:
      </p>
      <ul>
        <li>
          controlling the memory to the granularity required by the bootloader would require
          brittle and difficult-to-maintain, parallel data structures between the zkEVM and test
          suite
        </li>
        <li>modifying the code changed the attack surface compared to the original implementation</li>
        <li>
          any modifications would likely change the memory outlay and performance characteristics of
          the original implementation
        </li>
      </ul>
      <h3>Criteria for testing the bootloader</h3>
      <p>
        During this time, the bootloader code itself was being analyzed for possible attack
        vectors. As a result, a handful of criteria were surfaced that could help explore these
        attacks:
      </p>
      <ol>
        <li>
          Many transactions would need to be available to load into memory to explore execution
          paths in the case memory segregation was compromised
        </li>
        <li>
          Full control over each transaction was necessary to explore cases where invariants across
          the zkEVM and bootloader execution were violated
        </li>
        <li>Logging and exploring the memory space was key</li>
      </ol>
      <h2>Exploring tooling options</h2>
      <p>
        Initially the in-scope, zkSync Era EVM code was explored to be used for loading the
        bootloader and constructing its memory. The understanding was that the zkEVM already had
        data structures and interfaces available that would make loading arbitrary transactions into
        the bootloader&apos;s memory simple.
      </p>
      <p>
        While the code was available to explore, it was determined that the necessary
        &quot;plumbing&quot; to quickly get a proof-of-concept would take more time to understand
        and modify than was available. After discussing possibilities with the C4 sponsors, it was
        discovered that there was in fact a &quot;test node&quot; in development (era_test_node)
        that could provide a minimal environment for running the bootloader against individual
        transactions. This was quickly determined to be useful, and simple entry points and data
        structures were identified for controlling the bootloader memory:
      </p>
      <pre>
        <code>{`// matter-labs/era-test-node, src/node.rs
324:    if !transactions_to_replay.is_empty() {
325:        let _ = node.apply_txs(transactions_to_replay);
326:    }`}</code>
      </pre>
      <pre>
        <code>{`// matter-labs/era-test-node, src/node.rs
1204: pub fn run_l2_tx_inner(
...
1245:         let tx: Transaction = l2_tx.clone().into();
1246:
1247:         vm.push_transaction(tx);`}</code>
      </pre>
      <pre>
        <code>{`// matter-labs/zksync-era, core/lib/types/src/l2/mod.rs
133: pub struct L2Tx {`}</code>
      </pre>
      <h3>Roadblocks - single transaction mode</h3>
      <p>
        During discussions with one of the sponsors, it was made clear that the zkEVM used with the
        test node was configured to only run the bootloader with a single transaction at a time.
        This would be a roadblock. Scanning the code, it was determined that the solution was to
        include an existing VM setting:
      </p>
      <pre>
        <code>{`// matter-labs/zksync-era, core/lib/multivm/src/interface/types/inputs/execution_mode.rs
8:    vm::VmExecutionMode::Bootloader`}</code>
      </pre>
      <h3>Logging woes</h3>
      <p>
        During the implementation of a rough proof-of-concept, it was made clear that there was no
        easy way to read the logs from the bootloader through the test node. The two suggestions
        from a sponsor were:
      </p>
      <ol>
        <li>
          Use the <code>log0</code> - <code>log4</code> events in Yul so logs could be caught by the
          test node.
        </li>
        <li>
          Send transactions to the <code>Console</code> system contract.
        </li>
      </ol>
      <p>
        For the first option, the output would be a series of hex-encoded values according to the
        event parameters. For the second option, the test node would output the logged strings
        using when run with the correct command-line setting. This would be the preferred option.
      </p>
      <p>
        Unfortunately, neither seemed to be a great option, since the existing <code>debugLog</code>{' '}
        calls in the existing bootloader would not work. A third option was to be forking the{' '}
        <code>zksync-era</code> crate that was imported into the project and adding{' '}
        <code>println!</code> calls for when the <code>debugLog</code> hook was triggered.
      </p>
      <h3>Results</h3>
      <p>
        While there wasn&apos;t time to fully implement the plan, the intended plan of attack
        became:
      </p>
      <ol>
        <li>
          Add a command line setting through <code>clap</code> to support loading a JSON file with
          multiple transactions and their fields
        </li>
        <li>
          Parse the JSON with <code>serde</code> and load the data into <code>L2Tx</code> instances
        </li>
        <li>
          Fill <code>transactions_to_replay</code> with the data
        </li>
        <li>
          Switch the vm execution mode to <code>Bootloader</code> while this new command line
          setting is triggered
        </li>
        <li>
          Fork and update the <code>zksync-era</code> crate to output logs in the{' '}
          <code>debugLog</code> hook
        </li>
      </ol>
      <h4>Diagrams</h4>
      <Diagram
        src="/articles/zksync-tx-failure-mode.png"
        alt="Diagram of bootloader transaction failure modes"
      />
      <Diagram
        src="/articles/zksync-block-processing.png"
        alt="Bootloader and processing blocks: the server decommits the bootloader, fills EVM memory with transaction data, then charges, validates, and executes each transaction"
      />
      <Diagram
        src="/articles/zksync-init.png"
        alt="Diagram of bootloader initialization"
      />
      <Diagram
        src="/articles/zksync-core-contracts.png"
        alt="Diagram of zkSync core contracts and the diamond pattern"
      />
    </>
  )
}
