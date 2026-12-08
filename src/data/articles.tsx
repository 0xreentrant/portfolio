import type { ReactNode } from 'react'
import { devbrainhackArticles } from './devbrainhack'
import { PriceOracleBody } from './priceOracle'
import { ZksyncBootloaderBody } from './zksyncBootloader'

export type Article = {
  slug: string
  title: string
  dateLabel: string
  dateIso: string
  dek?: string
  cover?: { src: string; alt: string }
  thumbnail?: { src: string; alt: string }
  body: ReactNode
}

const blakeCover = {
  src: '/articles/blake-cover.jpg',
  alt: 'Blake. An example JavaScript SaaS built with Next.js, PostgreSQL, and Vercel on the cloud',
}

const qalmCover = {
  src: '/articles/qalm-cover.jpg',
  alt: 'Qalm. A quieter place to work.',
}

const qalmBuiltThumbnail = {
  src: '/articles/qalm-friction-free-poster.jpg',
  alt: 'Easy to learn. Grows with you.',
}

const mocksCover = {
  src: '/articles/mocks-cover.png',
  alt: 'Diagram: simple smoke tests call the third-party contracts that the app\'s features touch',
}

const oracleThumbnail = {
  src: '/articles/oracle-manipulation.png',
  alt: 'An attacker swaps 300 WETH for 374 INV on a thin SushiSwap pool and the INV price jumps along the constant-product curve',
}

const zksyncThumbnail = {
  src: '/articles/zksync-block-processing.png',
  alt: 'Bootloader and processing blocks: decommit the bootloader, fill EVM memory with transactions, then charge, validate, and execute each one',
}

function QalmBuiltBody() {
  return (
    <>
      <p>
        <a href="https://qalm.work">Qalm</a> was built to allow the talent and skills of neurodivergent workers to shine. No
        fancy colors, no streaks. Just what&apos;s necessary to do. Everything else that could get
        in the way disappears.
      </p>
      <figure>
        <img src="/articles/qalm-distraction-free.webp" alt="Distraction-free task tracking" />
        <figcaption>Distraction-free task tracking</figcaption>
      </figure>
      <h2>ADHD Needs a different way to work</h2>
      <p>
        An ideal user would be someone with ADHD. I&apos;m in that category. With my diagnosis of{' '}
        <a href="https://add.org/adhd-pi/">ADHD, Inattentive Type</a>, I find it a challenge to
        start new tasks without clarity or momentum, and too many tasks at once can be a
        challenge. I&apos;ve been able to operate in my professional career through medication,
        lists, and habit-building, all with various levels of success. What I wanted to know was
        how <em>other</em> people experienced this. I went through{' '}
        <a href="https://www.reddit.com/r/ADHD/search/?q=productivity&amp;cId=b30a252b-995f-405d-8b7e-aa4a406d708b&amp;iId=f133ea7e-d2db-41aa-8ec5-239bb510ce80">
          dozens of posts
        </a>{' '}
        from sites like Reddit to{' '}
        <a href="https://www.reddit.com/r/ADHD/comments/1xbilz0/">
          understand how people talk about having ADHD
        </a>
        ,{' '}
        <a href="https://www.reddit.com/r/ADHD/comments/1caue2l/adhd_folks_who_are_consistently_productive/">
          working as a person with ADHD
        </a>
        , and{' '}
        <a href="https://chadd.org/about-adhd/long-term-outcomes/">
          the pain they experience working in a world
        </a>{' '}
        that punishes a brain that{' '}
        <a href="https://childmind.org/article/how-is-the-adhd-brain-different/">
          doesn&apos;t work the same as neurotypical people
        </a>
        .
      </p>
      <blockquote>
        <p>Kuriyan et al. (2013) reported outcomes for young adults with ADHD:</p>
        <ul>
          <li>They were far less likely to enroll in a four-year college.</li>
          <li>
            They were 11 times more likely not to enroll in any school than to enroll in a
            four-year college.
          </li>
          <li>
            50% attended vocational or junior colleges, compared with 18% of the non-ADHD group.
          </li>
          <li>
            15% held a four-year degree, compared with 48% of the control group.
          </li>
          <li>
            0.06% held a graduate degree, compared with 5.4% of the control group.
          </li>
        </ul>
        <p>
          <a href="https://pubmed.ncbi.nlm.nih.gov/23359149/">Kuriyan et al., 2013</a>
        </p>
      </blockquote>
      <p>What I found were a handful of patterns:</p>
      <ul>
        <li>It&apos;s difficult to stick to one task</li>
        <li>At other times it&apos;s hard to switch focus</li>
        <li>Too many tasks cause overwhelm</li>
      </ul>
      <blockquote>
        <p>
          If ADHD has changed how you approach work or school, it&apos;s important to realize that
          this does <em>not</em> make you &ldquo;lazy&rdquo; or &ldquo;apathetic.&rdquo; Science
          has proven that the unique structure and chemistry of the{' '}
          <a href="https://add.org/adhd-brain/">ADHD brain</a> can make it difficult to pay
          attention and stay on track.
          <a href="https://pubmed.ncbi.nlm.nih.gov/29702087/">
            <sup>[3]</sup>
          </a>
        </p>
        <p>
          But with the right support and treatment, many people with ADHD can let go of those
          negative labels. They can find ways to manage their symptoms so they can focus when they
          need to on the things they care about.
        </p>
        <p>
          <a href="https://add.org/adhd-pi/">ADHD-PI at add.org</a>
        </p>
      </blockquote>
      <h2>Environment is the biggest leverage for ADHD productivity</h2>
      <p>
        The best advice about productivity with ADHD has come down to{' '}
        <a href="https://reverencebhs.com/blog/how-adhd-affects-focus-and-productivity/#:~:text=Environmental%20adjustments%20may,and%20completing%20responsibilities.">
          environment
        </a>{' '}
        and habits. A great quote I found was, &ldquo;Productivity systems don&apos;t work for me.
        What works better for me is engineering my environment for minimum friction and reduced
        cognitive load. Basically free up my head space to handle as much normal stuff as
        possible.&rdquo;
      </p>
      <p>
        That is what works for me, too. Low distraction, low friction. Little to no systems to
        keep up.{' '}
        <a href="https://www.reddit.com/r/ADHD/comments/1caue2l/comment/l0vokxb/">When</a>{' '}
        <a href="https://www.reddit.com/r/ADHD/comments/1caue2l/comment/l0ugq0s/">the</a>{' '}
        <a href="https://www.reddit.com/r/ADHD/comments/1caue2l/comment/l0ujjpx/">environment</a>{' '}
        <a href="https://www.reddit.com/r/ADHD/comments/1t39upi/comment/oju5mb1/">supports</a> my{' '}
        <a href="https://www.reddit.com/r/ADHD/comments/1t39upi/comment/ok09t5m/">working style</a>
        , I work better.
      </p>
      <blockquote>
        <p>
          Productivity systems don&apos;t work for me. What works better for me is engineering my
          environment for minimum friction and reduced cognitive load. Basically free up my head
          space to handle as much normal stuff as possible.
        </p>
        <p>
          <a href="https://www.reddit.com/r/ADHD/comments/1t39upi/comment/oju5mb1/">
            @Remarkable-Worth-303 on Reddit.com
          </a>
        </p>
      </blockquote>
      <p>What I know about engineering my environment is:</p>
      <ul>
        <li>clean areas: desk, desktop</li>
        <li>
          low noise interruption: limit alerts, stay in quiet areas or use noise canceling
          headphones
        </li>
        <li>
          limited visual stimulation: dark colors over bright, no distracting animations, reduce
          visible UI on screen
        </li>
        <li>
          limited context changes that interrupt flow: master one tool that handles 80% of my
          work for a task
        </li>
      </ul>
      <figure>
        <img src="/articles/qalm-workspace.webp" alt="My workspace" />
        <figcaption>My workspace</figcaption>
      </figure>
      <p>
        With that in mind, I started with an attempt to create the simplest task tracker that
        could support the work that I do, keeping in mind the need for a clean and
        distraction-free environment.
      </p>
      <ul>
        <li>A minimal UI with tasks and task notes became the target UI.</li>
        <li>I embedded an AI agent to help me reason through overwhelm.</li>
        <li>
          I added an &ldquo;I&apos;m Overwhelmed&rdquo; button to guide me through a breathing and
          mindfulness session, followed by CBT/ACT reframing and &ldquo;defusion&rdquo; exercises.
        </li>
      </ul>
      <h2>Qalm, the gentle assistant</h2>
      <p>
        <a href="https://qalm.work">Qalm</a> is the app, and it&apos;s the AI agent that the app uses to help unstick and clarify
        work. If you&apos;ve used ChatGPT, you&apos;ll understand how to use the AI chat. Just talk
        to it naturally and it will attempt to help with any concern. I reach for it when I have a
        rough idea for a task but need to break it down into concrete steps, or figure how it fits
        into my existing priorities. I&apos;ve asked it to clean up my work and rearrange my queue.
        It&apos;s helped me through Eisenhower Matrix exercises to pare down my priorities and
        help delegate the rest.
      </p>
      <p>
        What I don&apos;t use it for is to blindly create a plan of attack. All the best plans with
        ADHD need flexibility. I need to follow my energy levels and my attention. Sometimes that
        means I use the &ldquo;I&apos;m Overwhelmed&rdquo; button before restarting. Other times
        that means leaving my desk altogether to regroup.
      </p>
      <figure>
        <img src="/articles/qalm-chat-assistant.webp" alt="Qalm's chat assistant" />
        <figcaption>Qalm&apos;s chat assistant</figcaption>
      </figure>
      <h2>Psychology-Informed Breather, On-Demand</h2>
      <p>
        The <strong>I&apos;m Overwhelmed</strong> button is a favorite of mine. I am a huge fan of
        connecting with breath and body, especially when the workday begins to feel overwhelming.
        This feature helps me run through a body scan, breathing, and reframing exercises to
        reconnect with the moment. It takes heavy influence from Cognitive Behavioral Therapy
        (CBT), Acceptance and Commitment Therapy (ACT), and Psychophysiology (how our body
        affects the mind, and vice versa). While I make zero claims for medical outcomes (I am not
        a doctor!), I personally find relief in these methods for regaining presence and calm.
      </p>
      <figure>
        <img src="/articles/qalm-overwhelmed-break.webp" alt="Take a break, on-demand" />
        <figcaption>Take a break, on-demand</figcaption>
      </figure>
      <h2>Inspiration: take what works</h2>
      <p>Tools that inspired the UI were:</p>
      <ul>
        <li>
          Workflowy, for its simple use of nested bullet points to structure everything. Not
          perfect for my uses, but the concept of handling groups of tasks simply by nesting has
          been helpful.
        </li>
        <li>
          Notion, for its document-oriented interface and how it uses drag-and-drop to make
          reorganization simple. Documents and links to documents are the essential form of
          information retention and organization. In Qalm, tasks have notes, which are essentially
          documents. Notes can embed links to other tasks
        </li>
        <li>
          Vim, for its powerful, keyboard-driven, modal interface. While everything in Qalm can be
          operated with the mouse, providing the ability to control the app through keyboard
          shortcuts creates a seamless, friction-free experience. In Qalm, without moving the
          mouse, I can go from navigating the task queue with the keyboard, create a new task
          nested in a parent task, write notes for that task, then chat with the AI about that
          task - all with a few, easy to learn keystrokes.
        </li>
        <li>
          VSCode, for its ctrl+p quick finder and command bar. Nearly all commands and files are
          searchable and accessible, which keeps the spirit of quick and frictionless work. Qalm
          uses Ctrl+k and allows for all tasks, chats, and commands to be accessible with
          &ldquo;fuzzy searching&rdquo;, meaning fewer keystrokes and more seamless work.
        </li>
      </ul>
      <h2>Powerful yet friction-free</h2>
      <figure>
        <img src="/articles/qalm-friction-free.webp" alt="Easy to learn. Grows with you." />
        <figcaption>Easy to learn. Grows with you.</figcaption>
      </figure>
      <h2>Qalm isn&apos;t for everyone</h2>
      <p>
        I made this for everyone who has to power through the day, who feel drained by the extra
        lift to get through the modern work environment that was made for different brains. It&apos;s
        just not for everyone. This is not a gamified, project management platform for large teams.
        This is a minimalist platform for small teams of people with diverse brains. There are no
        flashy colors. It&apos;s collaborative, but without any swarm of people at once.
      </p>
      <p>
        It&apos;s a safe space to work, for people tired of open office concepts and endless
        alerts. It works as a tool to manage a person&apos;s energy levels. It doesn&apos;t create
        urgency. It&apos;s gentle. It&apos;s calm.
      </p>
      <h2>Qalm progress for the future</h2>
      <p>
        Primarily desktop has been the platform of choice for Qalm, however on mobile it is very
        usable. In a future version, mobile will be optimized, using more mobile-native controls
        such as drawers, swipe actions, long-press, etc as necessary.
      </p>
      <h2>What&apos;s next?</h2>
      <p>
        Create a Qalm workspace today at <a href="https://qalm.work">https://qalm.work</a>.
      </p>
    </>
  )
}

function QalmBody() {
  return (
    <>
      <p>
        DENVER, Nov. 24, 2026 - Qalm, a calm, organization-scoped task system, launched today at{' '}
        <a href="https://qalm.work">https://qalm.work</a> for neurodivergent makers and knowledge
        workers who need structure without the guilt, timers or ceremony of conventional
        productivity software.
      </p>
      <p>
        The premise is deliberately small: write down what occurs to you, pick one next thing and
        free up headspace.
      </p>
      <p>
        For many people, starting work does not feel like a straightforward choice. It can feel like
        trying to swim a resistance pool when everyone else is swimming in a normal pool. Familiar
        productivity systems can add another layer of management: streaks to maintain, timers that
        interrupt concentration, and rules that do not fit the way a person actually works.
      </p>
      <p>Qalm is designed around a different question: What is the next assigned thing?</p>
      <p>
        Users can brain-dump thoughts into a task queue, use task-scoped agent chat to turn a vague
        concern into a workable next step, and see their queue in order while everything else stays
        folded. The goal is not to make a person perform productivity. It is to make it easier to
        begin.
      </p>
      <p>
        "A lot of task software assumes that more visibility, more reminders and more process will
        help," said Alexander Perez, founder of Qalm. "For me, that often created more noise. Qalm
        is built around the moment when your head is full, you need to put the thoughts somewhere
        safe, and you need one thing you can actually do next."
      </p>
      <p>
        The product's focused Queue view keeps attention on the next task rather than a sprawling
        backlog. Its quieter workspace is intended for days when beginning feels like wading through
        a resistance pool. Qalm does not require a forced Pomodoro cycle or a prescribed commitment
        schedule. It gives people enough structure to keep moving while leaving room for slow days,
        changing energy and genuine periods of focus.
      </p>
      <p>
        Qalm also includes a graph view for dependencies and blockers. Rather than making every
        relationship visible all the time, it surfaces blockers when they matter. Users can see what
        is in the way, resolve it and return to the work without turning task planning into its own
        project.
      </p>
      <p>
        The product's agent assistance stays tied to the task at hand. A user can ask for help when
        overwhelmed, clarify a next step or work through a stuck point without adopting a new
        workflow or adding a separate tool to manage. The result is a task system that supports
        thinking without demanding constant attention.
      </p>
      <p>
        Qalm is intended for people who have watched productivity systems work briefly because they
        were new, then fade once the novelty wore off. It is built to be a system users can come
        back to: capture what is on their mind, choose one priority and call a day successful when
        that priority is done.
      </p>
      <p>
        "There is real friction in doing ordinary work that can be invisible to everyone around
        you," Perez said. "I wanted to build something steady enough to meet that challenge without
        turning it into a personal failure."
      </p>
      <p>
        Qalm is now publicly available at <a href="https://qalm.work">https://qalm.work</a>.
      </p>
      <h2>About Qalm</h2>
      <p>
        Qalm is a calm, organization-scoped task system built by Alexander Perez, a neurodivergent
        maker. It helps people capture tasks, identify one next thing, work in a quieter space and
        view blockers only when needed. Qalm is designed for reduced cognitive load, not gamified
        pressure or project-management ceremony. Learn more at{' '}
        <a href="https://qalm.work">https://qalm.work</a>.
      </p>
      <p>
        Media contact: Alex Perez,{' '}
        <a href="mailto:alexanderlperez@gmail.com">alexanderlperez@gmail.com</a>,{' '}
        <a href="https://qalm.work">https://qalm.work</a>
      </p>
    </>
  )
}

function Blake1Body() {
  return (
    <>
      <p>
        Blake is in open beta at <a href="https://blake.gitresethard.com/">https://blake.gitresethard.com/</a>. If you
        have thoughts or suggestions, leave a note and I will talk through it with you.
      </p>
      <p>
        For the past two weeks, I have been building a SaaS: Blake - the bookmark sharing assistant.
        It is a bookmark management tool that helps obsessive collectors of internet URLs, like
        myself, organize and share their collections into lists. It is still in progress, and the
        MVP lands soon.
      </p>
      <p>
        As they say, the devil is in the details: I am actually building Blake to showcase the
        skills I have built as a senior full-stack engineer over the last 12 years.
      </p>
      <p>
        In that time, I have worked for a number of different companies and startups, all of which
        have products behind paid subscriptions or internal systems (or have gone under). To a
        developer looking for a job today, that can become a roadblock. People need to see that I
        have the skills to pay the bills. Not one to lack the will to try, I opened the editor and
        the browser and went to work.
      </p>
      <h2>Modern web engineering in 2024</h2>
      <p>
        While it is still a work in progress, Blake is being built on a tech stack that reflects a
        fast, feature-rich, mobile-first, and responsive web application.
      </p>
      <p>The stack includes:</p>
      <ul>
        <li>
          <a href="https://nextjs.org">Next.js</a> - Quickly build for the frontend and backend
          using the best of Node.js and React.js, with server-side rendering and reactive state
          management.
        </li>
        <li>
          <a href="https://postgresql.org">PostgreSQL</a> - Highly scalable and performant data
          storage that can run anywhere.
        </li>
        <li>
          <a href="https://orm.drizzle.team">Drizzle ORM</a> - Fully TypeScript-typed database
          schemas and querying, without a special configuration language.
        </li>
        <li>
          <a href="https://tailwindcss.com">Tailwind CSS</a> - Industry-standard styles and theming,
          built for mobile-first work, without the runtime overhead.
        </li>
        <li>
          <a href="https://vercel.com">Vercel</a> - Cloud application hosting trusted by Adobe,
          Meta, Nintendo, and Zapier.
        </li>
      </ul>
      <p>
        These come together to make development a relatively pain-free experience and keep lag and
        frustration low for the people using it.
      </p>
      <h2>User experience design</h2>
      <p>
        When building apps, frustration is the killer for longevity. If you have worked at any kind
        of company that builds software, you know what it is like to field complaints through
        customer support and carry the weight of negative feedback from clients and users. Good
        design is not instantaneous, but good design from the start is a strategy to maximize
        delight for you and the ones using what you have built.
      </p>
      <p>
        To make sure the experience for Blake is as tight and aggravation-free as possible, the
        focus stayed on one main feature: organizing bookmarks into lists, from the Chrome browser,
        with a responsive user interface.
      </p>
      <h2>What is next</h2>
      <p>
        Blake is in open beta at <a href="https://blake.gitresethard.com/">https://blake.gitresethard.com/</a>. I will
        keep posting updates that range from more to less technical:
      </p>
      <ul>
        <li>UI/UX considerations</li>
        <li>Feature updates</li>
        <li>Technical challenges</li>
      </ul>
    </>
  )
}

function Blake2Body() {
  return (
    <>
      <p>
        Blake is in open beta at <a href="https://blake.gitresethard.com/">https://blake.gitresethard.com/</a>. If you
        have thoughts or suggestions, leave a note and I will talk through it with you.
      </p>
      <p>
        After building as a full-stack engineer for over a decade, I have collected examples of
        design preferences and opinions on user experience that inform how the software I build
        looks and feels. Yes, they are subjective, without hard science, but I can count on strong
        references to other applications with huge user bases and research teams of their own.
      </p>
      <h2>User experience: motivations</h2>
      <p>
        Even though the main goal with Blake is to demonstrate my full-stack JavaScript skills, it
        is useful to think about how a SaaS can develop through its intended offerings. To spark the
        imagination, I thought of two other platforms that inspired Blake.
      </p>
      <p>
        The major inspirations are Notion and Spotify, two apps that revolve around documents and
        lists. Because a bookmark is relative to a document, Blake is akin to the layer of Notion
        that collects documents in a simple and easy-to-navigate experience. In the same way, Blake
        is intended to make collecting bookmarks simple. The interface stays out of the way and only
        makes itself known when someone decides to act on the bookmark.
      </p>
      <p>
        Similarly to Spotify, Blake also intends to portray the list as the primary perspective: a
        thematic group, as tightly defined or loosely chaotic as the author intends. By providing
        the list as the single top-level organizing container, a user can find multiple ways to make
        use of it. For example:
      </p>
      <ul>
        <li>
          Lists can become a checklist for the last few days' worth of new bookmarks. One by one
          they can be explored, kept or removed for their worth, and notes made to collect whatever
          value each link provides.
        </li>
        <li>
          Lists can be a way to share knowledge with others. Bookmarks can be curated and shared,
          and others could leave comments to collect impressions, opinions, and interpretations for
          growing organizational knowledge between colleagues, friends, and teammates.
        </li>
        <li>
          Lists can group key information sources, such as rule-sets for favorite table-top games,
          documentation for projects in progress, recipes for the week, and so on.
        </li>
      </ul>
      <p>
        Lists are abstract enough to categorize nearly anything, and concrete enough to provide a
        skeleton for progression and further action.
      </p>
      <h2>Mobile considerations: core trade-offs</h2>
      <p>
        The major trade-off between a desktop app and a mobile one is screen real-estate and
        portability. With the desktop, we can present more features at once than you can with
        mobile. It also changes how someone understands how to navigate between content and
        functionality.
      </p>
      <h3>Fitts's Law</h3>
      <p>
        <a href="https://lawsofux.com/fittss-law/">Fitts's Law</a> extrapolates to three major
        rules:
      </p>
      <ol>
        <li>Touch targets should be large enough for users to accurately select them.</li>
        <li>Touch targets should have ample spacing between them.</li>
        <li>
          Touch targets should be placed in areas of an interface that allow them to be easily
          acquired.
        </li>
      </ol>
      <p>That affects a huge majority of UI/UX decisions and trade-offs when designing for mobile. For Blake, that applies in large part to:</p>
      <ul>
        <li>Dropdowns vs drawers: operating commands and actions.</li>
        <li>Button placement: clickability with mouse vs the finger.</li>
        <li>Priority of layout: most important controls closest to primary fingers.</li>
      </ul>
    </>
  )
}

function Blake3Body() {
  return (
    <>
      <p>
        Blake is in open beta at <a href="https://blake.gitresethard.com/">https://blake.gitresethard.com/</a>. If you
        have thoughts or suggestions, leave a note and I will talk through it with you.
      </p>
      <p>
        If you have ever found software online, then you will be familiar with the landing page. It
        is like the website version of a commercial, or a magazine ad that you can interact with. In
        the same way, a landing page is made to get us excited about what we might be buying.
      </p>
      <p>
        That is the point behind my design goal with Blake - the social bookmarks manager. By
        getting to the point at the beginning, and giving an opportunity to explore more themselves,
        the landing page is where a person can feel as if they have come to the right place for
        whatever they might have been missing.
      </p>
      <p>
        It is sales on one hand, and marketing on another. And it is channel-specific: it is made
        for people using web browsers, and less for those spending their time in social apps.
      </p>
      <p>
        So I made sure that the landing page worked on browsers for desktop, tablet, and mobile.
        Resize the page and you will see the thoughtful changes according to screen size.
      </p>
      <h2>Ideation and inspiration</h2>
      <p>
        At each stage of the development process I tend to figure out where the good jumping-off
        points are. These are like stops on a map to me. Because I could define Blake's branding, I
        could develop a clearer picture of the essentials the landing page would need to adequately
        explain what Blake provides. Because I am not primarily a designer, I need to hone my
        aesthetic sense using examples from more talented designers. I used some help here.
      </p>
      <h3>Sketching initial ideas</h3>
      <p>
        At first I began by visiting <a href="https://dribbble.com">Dribbble</a>. It is a large
        repository of designs from some of the industry's best designers, and a great place to
        jumpstart the design journey. I use their search to target designs for different kinds of
        UIs. Using it is simple. For example, I wanted to see designs for{' '}
        <a href="https://dribbble.com/search/saas-landing-page">SaaS landing page</a>, or{' '}
        <a href="https://dribbble.com/search/newsletter-signup">newsletter signup</a>.
      </p>
      <h2>Leveraging AI for inspiration</h2>
      <p>
        I knew that I wanted to play with design elements that were easily recognizable and
        reassuring. The brand idea for naming the idea Blake revolved around a helpful persona that
        made organizing and sparking community possible. This app would be a trusted facilitator for
        getting discussion started. Along those lines, I decided on the Alegria style of
        illustration, or Corporate Memphis. Sometimes it is hated, but it is often a light-hearted
        source of delight for marketing materials, and it is not yet squeezed of its aesthetic
        usefulness: Blake is a lightweight tool, and its aesthetics should reflect that.
      </p>
      <p>
        With that in mind, I began to ideate with the generative image creation functionality on
        ChatGPT. There were quite a few iterations before I settled on the final idea for the
        landing page's main illustration.
      </p>
    </>
  )
}

function MocksFigure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  // Diagrams are small raster images; keep them at natural size instead of stretching to the column.
  return (
    <figure style={{ textAlign: 'center' }}>
      <img
        src={src}
        alt={alt}
        style={{ width: 'auto', maxWidth: '100%', display: 'block', margin: '0 auto' }}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function MocksBody() {
  return (
    <>
      <blockquote>
        <p>
          Note: This article was written for web3 protocol developers. Security researchers will
          also get a little glimpse into techniques for testing protocols.
        </p>
      </blockquote>
      <p>
        Mocking expensive, slow, or complex-to-set-up components is a great way to make testing
        faster, cheaper, and simpler to leverage. However, the expectations of the mock can diverge
        from the expectations of the real-world object. When that happens, your codebase might not
        work, despite passing tests.
      </p>
      <p>
        The biggest threat to developing a protocol is the mental model of the protocol within the
        mind of the developer. A flawed mental model happens from numerous sources, but today we
        will focus on one: the false sense of security that comes with passing tests.
      </p>
      <blockquote>
        <p>
          Note: I am using the definition of "mock" as described by Martin Fowler in{' '}
          <a href="https://martinfowler.com/articles/mocksArentStubs.html">this article</a>.
        </p>
      </blockquote>
      <p>
        TL;DR: If you want to skip to actionable insights, jump to{' '}
        <a href="#how-can-i-ensure-our-mocks-are-correct">How can I ensure our mocks are correct?</a>
        .
      </p>
      <h2>Our case</h2>
      <p>
        Imagine getting green checkmarks on all your tests. You have built a suite to exercise the
        happy paths and even some edge cases. All tests passed. It is time to celebrate. But when
        you try to run the deployed example, something unsavory emerges.
      </p>
      <figure style={{ textAlign: 'center' }}>
        <img
          src="/articles/mocks-all-tests-green.png"
          alt="A test suite with every test passing, shown in green"
          style={{ display: 'block', margin: '0 auto' }}
        />
        <figcaption>All tests green, until the deployed example says otherwise</figcaption>
      </figure>
      <blockquote>
        <p>
          Note: Before you hire a firm to audit your code, make sure to fully deploy your code to a
          testnet with all third-party contracts and features available.
        </p>
      </blockquote>
      <p>
        You are going to think, "What is wrong? I coded this perfectly - all tests passed!" But your
        mocks fooled you. It is a false positive, and those green checkmarks are not giving the
        confidence they should. Let us break down what to keep in mind.
      </p>
      <h2>Mocks have tradeoffs</h2>
      <p>When we use mocks, we are making a tradeoff. Here are two main reasons to use them:</p>
      <ol>
        <li>Dependencies are too expensive, slow, or complex to spin up each time.</li>
        <li>We want our tests to run quickly and efficiently.</li>
      </ol>
      <h2>But what are the consequences?</h2>
      <p>These tradeoffs are acceptable when:</p>
      <ul>
        <li>You are building the protocol pre-launch.</li>
        <li>You are adding to an existing protocol.</li>
        <li>You are exploring new systems.</li>
      </ul>
      <p>
        However, in web3 financial protocols, stakes are high, and care must be taken before
        accepting real people's assets. As our favorite rug-pull{' '}
        <a href="https://rekt.news/stake-rekt/">journalist</a> says, "They say the house always
        wins. Not in crypto."
      </p>
      <h2 id="how-can-i-ensure-our-mocks-are-correct">How can I ensure our mocks are correct?</h2>
      <p>
        "But reentrant, we read the documentation front-to-back, and everything works as expected!"
      </p>
      <p>I get it. You have put in the work. But consider:</p>
      <ul>
        <li>The documentation could be wrong.</li>
        <li>The implementation may have changed.</li>
        <li>You might have used the wrong flag in a function.</li>
      </ul>
      <p>Then things break. Here is what to do before deploying your new protocol:</p>
      <ol>
        <li>Create smoke tests.</li>
        <li>Deploy on a fully-functional testnet and run manual tests.</li>
        <li>Build forking tests that fork a live network.</li>
        <li>Build integration tests for all major features.</li>
      </ol>
      <h2>What do these possibilities look like?</h2>
      <p>
        There is nothing like a real environment to expose the brittleness of a test suite's
        assumptions. In web3, this paranoia is warranted.
      </p>
      <h3>Smoke tests</h3>
      <p>
        If your contracts interface with third-party code, ensure to run manual or scripted tests
        for each feature. If mocks were passing but the tests fail, there is an issue with the mock.
      </p>
      <MocksFigure
        src="/articles/mocks-smoke-tests.png"
        alt="Diagram: simple smoke tests call the third-party contracts that the app's features touch"
        caption="Simple smoke tests exercise each feature that touches a third-party contract"
      />
      <h3>Manual testing on a testnet</h3>
      <p>
        Run tests on a testnet to ensure that all features that interact with third-party systems
        work. It is more accessible, but it may require amassing gas tokens.
      </p>
      <MocksFigure
        src="/articles/mocks-manual-tests.png"
        alt="Diagram: manually exercising features against third-party contracts on a testnet"
        caption="Manual testing against a live testnet"
      />
      <h3>Forking tests</h3>
      <p>
        Fork a live chain and run a local version. This gives more control and speed, but tests may
        take longer compared to mocking tests.
      </p>
      <MocksFigure
        src="/articles/mocks-forking-tests.png"
        alt="Diagram: a live testnet is forked locally and automated tests run against the local fork"
        caption="Fork a live network locally and run automated tests against it"
      />
      <h3>Live integration tests</h3>
      <p>
        Integration tests on a live testnet offer the most assurance of correctness, with all
        components deployed and no mocks. You will need testnet gas tokens for every run.
      </p>
      <MocksFigure
        src="/articles/mocks-integration-tests.png"
        alt="Diagram: automated integration tests running against contracts deployed on a live testnet"
        caption="Integration tests against a fully deployed testnet"
      />
      <h2>Conclusion</h2>
      <p>
        Mocks are helpful but come with tradeoffs. To avoid false positives, increase assurances by
        running tests against actual third-party code.
      </p>
      <p>
        In web3, it is critical to ensure that real money is not lost due to thefts or mishandling
        of digital assets. Test comprehensively, test often.
      </p>
    </>
  )
}

export const articles: Article[] = [
  {
    slug: 'i-built-qalm-overwhelmed-neurodivergent-talent',
    title: 'I built Qalm for overwhelmed, neurodivergent talent',
    dateLabel: 'December 1, 2026',
    dateIso: '2026-12-01',
    dek: 'Qalm was built to allow the talent and skills of neurodivergent workers to shine. No fancy colors, no streaks. Just what\'s necessary to do. Everything else that could get in the way disappears.',
    thumbnail: qalmBuiltThumbnail,
    body: <QalmBuiltBody />,
  },
  {
    slug: 'qalm-launches',
    title: 'Qalm launches a quieter task system for people who need one clear next thing',
    dateLabel: 'November 24, 2026',
    dateIso: '2026-11-24',
    dek: 'Built by neurodivergent maker Alexander Perez, Qalm helps knowledge workers get tasks out of their heads, reduce cognitive load and return to work without process theater.',
    cover: qalmCover,
    body: <QalmBody />,
  },
  {
    slug: 'building-blake-p3',
    title: 'Building Blake, P3 - The one where I build a landing page with help from AI',
    dateLabel: 'September 3, 2024',
    dateIso: '2024-09-03',
    dek: 'Landing pages as interactive ads, Dribbble as a jumping-off point, and ChatGPT as a sketch partner for Blake.',
    cover: blakeCover,
    body: <Blake3Body />,
  },
  {
    slug: 'building-blake-p2',
    title: 'Building Blake, P2 - UI/UX considerations',
    dateLabel: 'June 25, 2024',
    dateIso: '2024-06-25',
    dek: 'Notion, Spotify, and Fitts\'s Law as references for a list-first bookmark product that works on mobile.',
    cover: blakeCover,
    body: <Blake2Body />,
  },
  {
    slug: 'building-blake-p1',
    title: 'Building Blake, P1 - Building Blake, a Next.js SaaS for the cloud',
    dateLabel: 'June 5, 2024',
    dateIso: '2024-06-05',
    dek: 'Why I started Blake as a public proof of full-stack craft, and the stack behind the bookmark-sharing assistant.',
    cover: blakeCover,
    body: <Blake1Body />,
  },
  {
    slug: 'price-oracle-attacks-will-get-you-rekt-p1',
    title: 'Price Oracle Attacks Will Get You Rekt, P.1',
    dateLabel: 'May 1, 2024',
    dateIso: '2024-05-01',
    dek: 'What could go wrong when using trusted price feeds?',
    thumbnail: oracleThumbnail,
    body: <PriceOracleBody />,
  },
  {
    slug: 'testing-zksync-bootloader',
    title: 'Testing the zkSync Era bootloader',
    dateLabel: 'February 8, 2024',
    dateIso: '2024-02-08',
    dek: 'What does it take to test the security of a blockchain\'s most important core smart-contract?',
    thumbnail: zksyncThumbnail,
    body: <ZksyncBootloaderBody />,
  },
  {
    slug: 'mocks-in-protocol-tests',
    title: 'Mocks in your web3 protocol tests fool you',
    dateLabel: 'October 19, 2023',
    dateIso: '2023-10-19',
    dek: 'Green checkmarks are not the same as confidence. When mocks diverge from the real world, protocols ship false positives.',
    cover: mocksCover,
    body: <MocksBody />,
  },
  ...devbrainhackArticles,
]

export function getArticle(slug: string | null) {
  if (!slug) return undefined
  return articles.find((article) => article.slug === slug)
}
