function Diagram({ src, alt }: { src: string; alt: string }) {
  return (
    <figure>
      <img src={src} alt={alt} />
    </figure>
  )
}

function Formula({ children }: { children: string }) {
  return (
    <pre>
      <code>{children}</code>
    </pre>
  )
}

export function PriceOracleBody() {
  return (
    <>
      <blockquote>
        <p>
          NOTE: This article assumes the reader has experience with DeFi products and smart contract
          development, but little substantial security or auditing experience.
        </p>
      </blockquote>
      <p>
        Today we&apos;re going to explore Price Oracle Attacks. In the proceeding exploration, take
        time to follow the included links for more background information. I&apos;d like to make
        sure you can follow along with me.
      </p>
      <h2>Price Oracle Attacks Will Get You Rekt</h2>
      <p>
        DeFi has seen, in real money, over $8,000,000,000, lost in hacks. You&apos;ve probably been
        a victim. If you&apos;ve released anything within the DeFi ecosystem, you might have had it
        happen to you. During this series, we&apos;ll explain the one technique used to perform
        these hacks. In this part, we&apos;ll be looking specifically at a noteworthy hack on
        Inverse Finance.
      </p>
      <h2>A Common Tool and a Common Attack</h2>
      <p>
        Inverse Finance&apos;s Frontier protocol was{' '}
        <a href="https://rekt.news/inverse-finance-rekt/">hacked on April 2nd, 2022 for $15.6m</a>{' '}
        using a <a href="https://ethereum.org/en/developers/docs/oracles/">Price Oracle</a> attack.
      </p>
      <p>
        Price oracle attacks are among the top 10 types of hacks{' '}
        <a href="https://medium.com/immunefi/the-top-10-most-common-vulnerabilities-in-web3-bf7a921d489f#:~:text=V03%3A2023%20Oracle/Price%20Manipulation">
          according to Immunefi
        </a>
        . To underscore how high the cost is, consider that the{' '}
        <a href="https://rekt.news/mango-markets-rekt/">two</a>{' '}
        <a href="https://rekt.news/cream-rekt-2/">costliest</a> price oracle attacks account for
        $245,000,000 lost in DeFi alone. Why this keeps happening is that getting useful price feeds
        in DeFi is not a solved problem, and so developers face trade-offs in providing useful price
        feeds when building protocols. Popular CeFi exchange Coinbase{' '}
        <a href="https://www.coinbase.com/blog/introducing-the-coinbase-price-oracle">
          judges the problem clearly
        </a>
        :
      </p>
      <blockquote>
        <p>
          There are two main approaches to making asset prices available for DeFi: publishing signed
          price data from an off-chain source like an exchange, or using prices from algorithmic
          decentralized exchanges (DEXes) such as Uniswap or Kyber.
        </p>
        <p>
          Unfortunately, both suffer from major problems. Using data from an off-chain source
          requires trusting the publisher to post correct prices and keep the signing key safe - the
          latter historically has proven to be a difficult problem, especially when stakes are high.
          Similarly, relying on DEX-generated on-chain feeds exposes protocols to various novel
          attack vectors yet to be fully explored.
        </p>
      </blockquote>
      <p>
        Oracles rely on data that might require off-chain trust. Or reliance on potentially faulty
        on-chain calculations from 3rd-parties. Simply put, a bad price oracle means a bad financial
        calculation - anathema to the whole concept of accounting.
      </p>
      <h3>What makes a Price Oracle attack</h3>
      <p>
        It&apos;s leveraging the tradeoffs an oracle chooses. For example, an oracle might need to
        get the most up-to-date price, but because their prices are determined strictly by reserve
        ratios, the price is liable to be manipulated by a motivated attacker when the pool
        liquidity is sufficiently low. As an opposing example, if an oracle is configured to smooth
        out volatility in prices by taking averages across a long time span, then prices might not
        reflect true market value. To find a middle ground, some oracles take an average of multiple
        values. As this first Price Oracle attack is explained, it&apos;ll become clear that
        vulnerabilities can still emerge.
      </p>
      <h2>Price Oracle Attacks by Example</h2>
      <p>
        Price Oracle attacks had <a href="https://defillama.com/hacks">been done before</a> in DeFi.
        It wouldn&apos;t even be the last time our protocol in question would be hacked. But, in
        spite of millions on the line, it happened, all because Inverse Finance missed a
        vulnerability in how their assets were priced.
      </p>
      <p>To explain, we&apos;ll describe the vulnerability, then explore how it all came together.</p>
      <h3>Inverse Finance - a Calculated Attack with a Small Pool</h3>
      <p>
        Here&apos;s the bottom line for the Inverse hack. As{' '}
        <a href="https://www.coindesk.com/tech/2022/04/02/defi-lender-inverse-finance-exploited-for-156-million/">
          reported by Coindesk
        </a>
        :
      </p>
      <blockquote>
        <p>
          According to blockchain security firm{' '}
          <a href="https://twitter.com/peckshield/status/1510232640338608131">PeckShield</a>, the
          Inverse attacker took advantage of a vulnerability in a{' '}
          <a href="https://andrecronje.medium.com/keep3r-v2-oracles-8895f107561b">
            Keep3r price oracle
          </a>{' '}
          Inverse uses to track token prices. The attacker tricked the oracle into thinking that the
          price of Inverse&apos;s INV token was extraordinarily high, and then took out
          multimillion-dollar loans on Anchor using the inflated INV as collateral.
        </p>
      </blockquote>
      <p>Specifically:</p>
      <ol>
        <li>
          The price of the INV token came from the INV/WETH pool on SushiSwap, which forked the{' '}
          <a href="https://docs.uniswap.org/contracts/v2/concepts/core-concepts/pools">
            Uniswap v2 Pool
          </a>
          . This pool provided a price oracle that used{' '}
          <a href="https://docs.uniswap.org/contracts/v2/concepts/core-concepts/oracles">
            time-weighted average prices
          </a>{' '}
          (TWAP) available to 3rd-parties. This oracle&apos;s price was safe from manipulation,{' '}
          <a href="https://docs.uniswap.org/contracts/v2/concepts/core-concepts/oracles#:~:text=the%20cost%20of%20manipulation%20increases%20(approx.%20linear)%20with%20liquidity%20on%20Uniswap%2C%20as%20well%20as%20(approx.%20linear)%20with%20the%20length%20of%20time%20over%20which%20you%20average">
            as long as there was enough liquidity
          </a>{' '}
          in a pool to make the attack too expensive.
        </li>
        <li>The INV/ETH pool did not have enough liquidity to defend against a price manipulation attack.</li>
        <li>
          Inverse Finance&apos;s lending pools used <a href="https://keep3r.network/">the Keep3r network</a>{' '}
          to retrieve the prices from the SushiSwap. This oracle would only use the most up-to-date
          prices as long as the difference in time between the SushiSwap pool last record and
          Keep3r&apos;s last record{' '}
          <a href="https://inspexco.medium.com/inverse-finances-incident-analysis-inv-price-manipulation-b15c2e917888#:~:text=2%E2%80%99s%20wallet.-,Root%20Cause%20Analysis,-The%20core%20oracle">
            were not equal
          </a>
          .
        </li>
        <li>The attacker made sure the time difference between both records were equal.</li>
      </ol>
      <p>
        Despite the obstacles put in place by Uniswap&apos;s V2 TWAP design, cloned by SushiSwap, as
        well as the layer provided by Keep3r&apos;s oracle, INV was price manipulated - the oracles
        in place could not defend against the attack.
      </p>
      <p>
        Let&apos;s run through the key factors of the attack scenario before we discuss the
        implementation details. That way we&apos;ll be able to see why each piece of the
        vulnerability made the attack possible.
      </p>
      <h3>The Price Manipulation - Leverage</h3>
      <p>
        Recall that the Uniswap V2 AMM uses a{' '}
        <a href="https://docs.uniswap.org/contracts/v2/concepts/protocol-overview/how-uniswap-works#:~:text=Pairs%20act%20as%20automated%20market%20makers">
          constant product formula
        </a>{' '}
        to price its assets. In this case, when a pool has limited liquidity, the constant product
        formula provides prices with much greater slippage. From the{' '}
        <a href="https://docs.uniswap.org/contracts/v2/concepts/protocol-overview/how-uniswap-works#:~:text=This%20formula%20has%20the%20desirable%20property%20that%20larger%20trades%20(relative%20to%20reserves)%20execute%20at%20exponentially%20worse%20rates%20than%20smaller%20ones.">
          Uniswap docs
        </a>
        :
      </p>
      <blockquote>
        <p>
          This formula has the desirable property that larger trades (relative to reserves) execute
          at exponentially worse rates than smaller ones.
        </p>
      </blockquote>
      <p>
        For the low-liquidity WETH/INV pool, the INV received after the swap removed so much
        liquidity that its price in that pool skyrocketed. Any protocols using the price of INV
        according to that pool would now report this manipulated price nearly 50x higher than
        originally.
      </p>
      <p>Study the figure below:</p>
      <Diagram
        src="/articles/oracle-manipulation.png"
        alt="An attacker swaps 300 WETH for 374 INV on the low-liquidity SushiSwap INV/WETH pool, and the constant-product curve sends the INV price from p1 to a much higher p2"
      />
      <p>
        In the first step,{' '}
        <a href="https://app.blocksec.com/explorer/tx/eth/0x20a6dcff06a791a7f8be9f423053ce8caee3f9eecc31df32445fc98d4ccd8365?line=9">
          a low liquidity pool was targeted (WETH/INV)
        </a>
        , and was manipulated by swapping 300 WETH. This caused the price of INV to jump from 0.106
        WETH (about $366) to 5.966 WETH (about $20,583),{' '}
        <a href="https://www.oklink.com/academy/en/2022/07/12/hot-inverse-finance-loses-over-15m-in-oracle-manipulation#:~:text=INV%20price%20from-,0.106%20WETH%20(about%20%24366)%20to%205.966%20WETH%20(about%20%2420%2C583),-in%20the%20WETH">
          according to analytics firm OKLINK&apos;s report
        </a>
        .
      </p>
      <p>The fund flow highlighted area shown below is the key price manipulation.</p>
      <Diagram
        src="/articles/oracle-swap-flow.png"
        alt="Fund-flow diagram of the swap that manipulated the INV price"
      />
      <h4>Small Pool Big Pressure</h4>
      <p>
        The big question is then, &quot;Why is INV/WETH the target when there were other pools
        around?&quot; In fact, our attacker did swap for vastly more INV using the INV/DOLA pool.
        However, when we inspect the Inverse Finance lending contract on Etherscan we can see it
        uses the INV/WETH pool TWAP to determine an account&apos;s liquidity:
      </p>
      <Diagram
        src="/articles/oracle-keep3r-pool.png"
        alt="Inverse Finance lending contract reading the INV/WETH pool TWAP"
      />
      <p>
        The attacker knew that loan withdrawals using INV were priced internally by checking the
        INV/WETH pool prices, and that the INV/WETH pool had dangerously low liquidity.
      </p>
      <p>
        When it comes to price oracle attacks,{' '}
        <a href="https://chain.link/education-hub/market-manipulation-vs-oracle-exploits#:~:text=Oracle%20Exploit%20as%20a%20Result%20of%20Poor%20Market%20Coverage">
          Chainlink describes this instance best
        </a>
        :
      </p>
      <blockquote>
        <p>
          Poor market coverage can lead to oracles misreporting the price of an asset. Relying on
          only a subset of all trading environments makes them vulnerable to an oracle exploit if
          that subset is manipulated, even when the majority of trading environments and the
          market-wide price remain unaffected.
        </p>
        <p>
          For example, if an asset is traded across five exchanges and 85% of trading volume takes
          place on two of those exchanges, relying on the other three low-liquidity exchanges for
          price inputs would give the oracle poor market coverage. If a malicious actor manipulated
          the price on those three low-liquidity exchanges, then the oracle would report a price
          that differs from the actual market-wide price, leading to possible exploits.
        </p>
      </blockquote>
      <p>
        Inverse Finance&apos;s oracles had wildly poor market coverage. We&apos;ll see that
        ultimately only a single market was considered.
      </p>
      <h3>Exploiting the Weak Oracle</h3>
      <p>
        <a href="https://app.blocksec.com/explorer/tx/eth/0x600373f67521324c8068cfd025f121a0843d57ec813411661b07edc5ff781842">
          For the first block of the attack, the price of INV has been manipulated near 50x higher
        </a>
        . What happens in the next block is shown in the diagram below:
      </p>
      <Diagram
        src="/articles/oracle-theft.png"
        alt="The next block: the attacker syncs the pool, deposits inflated INV, and withdraws the lending-pool funds"
      />
      <p>
        Since Sushi&apos;s pools use the Uniswap V2 TWAP, the attacker must wait until the next
        block to ensure the manipulated price becomes the pool&apos;s actual price. After manually
        forcing the pool to do so with{' '}
        <a href="https://github.com/Uniswap/v2-core/blob/ee547b17853e71ed4e0101ccfd52e70d5acded58/contracts/UniswapV2Pair.sol#L197-L200">
          sync
        </a>
        , the attacker takes his profits by depositing their INV and withdrawing all the funds from
        Inverse&apos;s lending pools, netting themselves roughly $15.6 million in stolen funds.
      </p>
      <h2>The missing link - MEV</h2>
      <p>
        If you&apos;ve been reading and wondering, &quot;How did this guy get away with the attack
        without be arbitraged to oblivion?&quot; I won&apos;t be{' '}
        <a href="https://twitter.com/bertcmiller/status/1510284763332071427">
          exploring the details
        </a>{' '}
        here but the high level summary is this:
      </p>
      <Diagram
        src="/articles/oracle-spam.png"
        alt="The attacker hides the manipulation from arbitrage bots in the public mempool"
      />
      <p>
        The attacker knows that MEV bots and arbitrageurs are waiting for price discrepancies. To
        protect against their manipulation getting arbitraged they opted to hide their transaction
        by directly sending it as a bundle using Flashbots.
      </p>
      <Diagram
        src="/articles/oracle-bundle.png"
        alt="The attack transaction is sent as a Flashbots bundle"
      />
      <h2>Lessons Learned</h2>
      <p>
        Let&apos;s walk in the shoes of the devs and roleplay them in a room, the second after the
        incident.
      </p>
      <p>&quot;Why could the attacker do this?&quot;</p>
      <p>&quot;What assumptions did they break wide open?&quot;</p>
      <p>&quot;How can we protect ourselves next time?&quot;</p>
      <h3>Poor choices and missed chances</h3>
      <p>
        Let&apos;s look at the actual oracles in play for this Price Oracle attack. To be clear, the
        oracles themselves are battle-tested across a wide range of use-cases. It was how they were
        utilized and the conditions around them that created the vulnerability.
      </p>
      <p>
        There has been some hand-waving used to simplify the explanation: the Keep3r oracle was
        designed to use multiple price feeds, and not just the one SushiSwap pool we described in
        the attack. In fact, the oracle was configure to query both Uniswap and SushiSwap INV/WETH
        pools for prices.
      </p>
      <p>How is that true, yet still our attacker still exploits the protocol?</p>
      <h4>SushiSwap - the low-liquidity pool danger</h4>
      <p>
        It all begins with the price manipulation on the low-liquidity INV/WETH pool. By leaning on
        this pool for such a critical function as computing prices of lending pool, the protocol
        opened the door for a motivated attacker to control how much they could withdraw from
        Inverse, in bad faith. A single big trade, and the price moves dramatically.
      </p>
      <Diagram
        src="/articles/oracle-amm.png"
        alt="Constant-product AMM curve: a large trade against a thin pool moves the price sharply"
      />
      <h4>Keep3r Oracle Design - Unused Oracles</h4>
      <p>
        In our scenario, Inverse used a{' '}
        <a href="https://github.com/keep3r-network/keep3r.network/blob/a6897007db6e656e0e310ed7ee4ad42904fe2794/contracts/Keep3rV2OracleFactory.sol#L23C10-L23C24">
          Keep3r V2 Oracle
        </a>{' '}
        as the final say in their price feed strategy. In front of that were feeds from a couple of
        INV/WETH pools as we&apos;ll see.
      </p>
      <p>
        <a href="https://app.blocksec.com/explorer/tx/eth/0x20a6dcff06a791a7f8be9f423053ce8caee3f9eecc31df32445fc98d4ccd8365?line=20&debugLine=20">
          Looking into the transaction at the time of the attack
        </a>
        , we can see there are two feeds, and each feed&apos;s pair ends up being:
      </p>
      <ol>
        <li>
          <a href="https://etherscan.io/address/0x73E02EAAb68a41Ea63bdae9Dbd4b7678827B2352#readContract">
            Uniswap INV/ETH
          </a>
        </li>
        <li>
          <a href="https://etherscan.io/address/0x328dFd0139e26cB0FEF7B0742B49b0fe4325F821#readContract">
            SushiSwap INV/ETH
          </a>
        </li>
      </ol>
      <Diagram
        src="/articles/oracle-price-feeds.png"
        alt="Two price feeds, Uniswap INV/ETH and SushiSwap INV/ETH, configured on the Keep3r oracle"
      />
      <p>
        We&apos;d imagine this to be helpful in the protocol&apos;s defense, if they both
        contributed to protecting the INV price. That is not the case. We&apos;ll take note of this
        while thinking through a key mechanism in the oracle: how Keep3r&apos;s TWAP prices are
        updated.
      </p>
      <h4>Keep3r TWAP - Tradeoffs</h4>
      <blockquote>
        <p>
          NOTE: Keep3r V2 oracles use the same interface as{' '}
          <a href="https://docs.uniquote.finance/">Keep3r V1 oracles</a>
        </p>
      </blockquote>
      <p>
        There are two major considerations when it comes to price feeds: Freshness and Security. For
        the Keep3r V2 oracle,{' '}
        <a href="https://docs.uniquote.finance/#price-feeds">
          there are two functions that correspond to either consideration:
        </a>
      </p>
      <ul>
        <li>
          Freshness: <code>current()</code>
        </li>
      </ul>
      <pre>
        <code>{`// returns the amount out corresponding to the amount in for a given token using the moving average over the time
function current(address tokenIn, uint amountIn, address tokenOut) external view returns (uint amountOut)`}</code>
      </pre>
      <p>
        This generates a simple TWAP using the difference between the actual pool&apos;s TWAP and
        the last price records by the pool and Keep3r oracle. Essentially:
      </p>
      <Formula>
        amountOut = amountIn × (pool.price0CumulativeLast - lastObservation.price0Cumulative) /
        (pool.lastCumulativePriceTimestamp - observation.lastObservationTimestamp)
      </Formula>
      <ul>
        <li>
          Security: <code>quote()</code>
        </li>
      </ul>
      <pre>
        <code>{`// returns the amount out corresponding to the amount in for a given token using the moving average over the time taking granularity samples
function quote(address tokenIn, uint amountIn, address tokenOut, uint granularity) external view returns (uint amountOut)`}</code>
      </pre>
      <p>
        This second function creates its own TWAP by averaging the accumulated price observations
        itself. It supports an arbitrary &quot;lookback&quot; window (<code>granularity</code>),
        enabling callers to adjust their TWAP according to the desired level of volatility.
      </p>
      <p>Outlining the concept is the averaging logic:</p>
      <pre>
        <code>{`for (; i < _length; i++) {
    nextIndex = i+1;
    currentObservation = observations[i];
    nextObservation = observations[nextIndex];
    priceAverageCumulative += _computeAmountOut(
        currentObservation.price0Cumulative,
        nextObservation.price0Cumulative,
        nextObservation.timestamp - currentObservation.timestamp, amountIn);
}`}</code>
      </pre>
      <p>
        This looks like the function one would like to use in the case of a price manipulation
        attack. This is not the case for Inverse Finance&apos;s lending platform, and{' '}
        <code>current()</code> is used instead.
      </p>
      <p>
        Security is traded for Freshness. What ends up aiding the attacker is that Freshness allows
        the extreme spike in the manipulated price to affect Inverse&apos;s lending rates.
      </p>
      <h4>Keep3r&apos;s Freshness function - a volatility sieve</h4>
      <p>
        <code>current()</code>{' '}
        <a href="https://github.com/keep3r-network/keep3r.network/blob/a6897007db6e656e0e310ed7ee4ad42904fe2794/contracts/Keep3rV2OracleFactory.sol#L90-L111">
          samples a single observation and computes the latest data from the pool TWAP
        </a>
        . For the purpose of freshness this is essential.
      </p>
      <pre>
        <code>{`uint price0Cumulative = IUniswapV2Pair(pair).price0CumulativeLast() * e10 / Q112;

// later, compute the price...

amountOut = _computeAmountOut(_observation.price0Cumulative, price0Cumulative, timeElapsed, amountIn);`}</code>
      </pre>
      <p>
        However, in the case that a pool&apos;s price is manipulated artificially, that manipulated
        price will pass through to the oracle&apos;s caller with little change compared to a more
        robust sampling of market prices.
      </p>
      <p>
        Worse, any defense <code>current()</code> provided against volatility through Keep3r
        observations is nullified by a vulnerability to stale observations.
      </p>
      <h4>Keep3r Vulnerability - computing with canceled terms</h4>
      <p>
        The{' '}
        <a href="https://github.com/keep3r-network/keep3r.network/blob/a6897007db6e656e0e310ed7ee4ad42904fe2794/contracts/Keep3rV2OracleFactory.sol#L86-L88">
          actual computation to generate the price data
        </a>{' '}
        is this:
      </p>
      <pre>
        <code>{`amountOut = amountIn * (end - start) / e10 / elapsed;`}</code>
      </pre>
      <p>
        With the parameters used in the call to <code>_computeAmountOut</code> in{' '}
        <code>current()</code> we can see that expanded to:
      </p>
      <Formula>
        amountOut = amountIn × (pool.price0CumulativeLast - lastObservation.price0Cumulative) /
        (pool.lastCumulativePriceTimestamp - observation.lastObservationTimestamp)
      </Formula>
      <p>
        If we expand the values in the equation,{' '}
        <a href="https://inspexco.medium.com/inverse-finances-incident-analysis-inv-price-manipulation-b15c2e917888#:~:text=When%20putting%20every%20parameter%20into%20the%20calculation%20of%20_computeAmountOut()%20function">
          then cancel like terms
        </a>
        , the resulting equation becomes:
      </p>
      <Formula>amountOut = amountIn × pool.price0CumulativeLast</Formula>
      <p>Any defenses provided by Keep3r&apos;s TWAP were disabled completely.</p>
      <h3>Aftermath</h3>
      <p>
        In all, these vulnerabilities were missed chances to use a more robust source of fair market
        value with a more secure TWAP. $15 million was lost by Inverse and the lending pools were
        frozen. The Frontier protocol was shut down and replaced with a new one. Since, Inverse has
        been making regular payments to compensate affected users.
      </p>
      <h2>What to ask for next time</h2>
      <p>
        In Part II of this series, we&apos;ll examine more deeply the questions security-minded
        developers and auditors can ask while encountering price oracles.
      </p>
      <p>What kind of questions can help uncover this kind of flaw?</p>
      <ul>
        <li>Is the time window on the TWAP wide enough to handle the expected volatility?</li>
        <li>Could the oracle be getting data from a single, thinly-traded pool?</li>
        <li>Is there sufficient market coverage to be sure the prices reflect fair market value?</li>
        <li>
          How many price feeds would be necessary to make a price manipulation attack prohibitively
          expensive?
        </li>
        <li>Is the chain we use more or less susceptible to MEV?</li>
        <li>
          Have we exhausted our list of possible attacks to our oracle systems and audited the code
          to invalidate them?
        </li>
        <li>Are there any circuit-breakers in place to prevent attackers from using manipulated prices?</li>
      </ul>
      <p>Stay tuned for Part II.</p>
      <p>Alex Perez (reentrant)</p>
    </>
  )
}
