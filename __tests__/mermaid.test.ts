import { beforeEach, describe, expect, it } from "bun:test"
import path from "path"

import { disableConsoleLog, svgSnapshot } from "./test.utils"

import { injectMermaidSVGPolyfills, RECOMMENDED_MERMAID_CONFIG } from "../src"


function mulberry32(seed = 0x12345678) {
  let t = seed >>> 0
  return function () {
    t += 0x6D2B79F5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}




await injectMermaidSVGPolyfills(globalThis, {
  default: path.join(__dirname, "../fonts", "open-sans.ttf"),
  "trebuchet ms": path.join(__dirname, "../fonts", "trebuchet-ms.ttf"),
  // "sans-serif": path.join(__dirname, "../fonts", "open-sans.ttf"),
  // "open sans": path.join(__dirname, "../fonts", "open-sans.ttf"),
})



const { default: mermaid } = await import("mermaid")

mermaid.initialize(RECOMMENDED_MERMAID_CONFIG(globalThis))

const OriginalDate = Date

describe("Mermaid SVG Rendering", () => {
  beforeEach(() => {
    const deterministicRandom = mulberry32(0xDEADBEEF)
    Math.random = deterministicRandom


    let now = 1600000000000
    let nowDate = 1766359000000

    globalThis.Date = function (...args) {
      if (this instanceof Date) {
        // Called with `new Date(...)`

        if (args.length === 0) {
          try {
            return new OriginalDate(nowDate)
          } finally {
            nowDate += 2000
          }
        }
        return new OriginalDate(...args)
      }
      // Called as Date() (no `new`)
      return OriginalDate()
    }

    globalThis.Date.prototype = OriginalDate.prototype
    Date.now = () => {
      now += 2000
      return now
    }

    let perfNow = 0
    performance.now = () => {
      perfNow += 1
      return perfNow
    }
  })

  const architectureBeta = `
architecture-beta
    group api(cloud)[API]

    service db(database)[Database] in api
    service disk1(disk)[Storage] in api
    service disk2(disk)[Storage] in api
    service server(server)[Server] in api

    db:L -- R:server
    disk1:T -- B:server
    disk2:T -- B:db
`


  const graphTD = `
graph TD;
  A-->B;
  A-->C;
  B-->D;
  C-->D;
`

  const stateDiagramV2 = `
stateDiagram-v2
    [*] --> Still
    Still --> [*]

    Still --> Moving
    Moving --> Still
    Moving --> Crash
    Crash --> [*]
`

  const classDiagram = `
classDiagram
    note "From Duck till Zebra"
    Animal <|-- Duck
    note for Duck "can fly\ncan swim\ncan dive\ncan help in debugging"
    Animal <|-- Fish
    Animal <|-- Zebra
    Animal : +int age
    Animal : +String gender
    Animal: +isMammal()
    Animal: +mate()
    class Duck{
        +String beakColor
        +swim()
        +quack()
    }
    class Fish{
        -int sizeInFeet
        -canEat()
    }
    class Zebra{
        +bool is_wild
        +run()
    }
`

  const erDiagram = `
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : includes
    CUSTOMER {
        string id
        string name
        string email
    }
    ORDER {
        string id
        date orderDate
        string status
    }
    PRODUCT {
        string id
        string name
        float price
    }
    ORDER_ITEM {
        int quantity
        float price
    }
`

  const radarBeta = `
---
title: "Grades"
---
radar-beta
  axis m["Math"], s["Science"], e["English"]
  axis h["History"], g["Geography"], a["Art"]
  curve a["Alice"]{85, 90, 80, 70, 75, 90}
  curve b["Bob"]{70, 75, 85, 80, 90, 85}

  max 100
  min 0

`


  const requirementDiagram = `
requirementDiagram
    requirement test_req {
    id: 1
    text: the test text.
    risk: high
    verifymethod: test
    }

    element test_entity {
    type: simulation
    }

    test_entity - satisfies -> test_req
`


  const sankeyBeta = `
sankey-beta

Agricultural 'waste',Bio-conversion,124.729
Bio-conversion,Liquid,0.597
Bio-conversion,Losses,26.862
Bio-conversion,Solid,280.322
Bio-conversion,Gas,81.144
Biofuel imports,Liquid,35
Biomass imports,Solid,35
Coal imports,Coal,11.606
Coal reserves,Coal,63.965
Coal,Solid,75.571
District heating,Industry,10.639
District heating,Heating and cooling - commercial,22.505
District heating,Heating and cooling - homes,46.184
Electricity grid,Over generation / exports,104.453
Electricity grid,Heating and cooling - homes,113.726
Electricity grid,H2 conversion,27.14
Electricity grid,Industry,342.165
Electricity grid,Road transport,37.797
Electricity grid,Agriculture,4.412
Electricity grid,Heating and cooling - commercial,40.858
Electricity grid,Losses,56.691
Electricity grid,Rail transport,7.863
Electricity grid,Lighting & appliances - commercial,90.008
Electricity grid,Lighting & appliances - homes,93.494
Gas imports,NGas,40.719
Gas reserves,NGas,82.233
Gas,Heating and cooling - commercial,0.129
Gas,Losses,1.401
Gas,Thermal generation,151.891
Gas,Agriculture,2.096
Gas,Industry,48.58
Geothermal,Electricity grid,7.013
H2 conversion,H2,20.897
H2 conversion,Losses,6.242
H2,Road transport,20.897
Hydro,Electricity grid,6.995
Liquid,Industry,121.066
Liquid,International shipping,128.69
Liquid,Road transport,135.835
Liquid,Domestic aviation,14.458
Liquid,International aviation,206.267
Liquid,Agriculture,3.64
Liquid,National navigation,33.218
Liquid,Rail transport,4.413
Marine algae,Bio-conversion,4.375
NGas,Gas,122.952
Nuclear,Thermal generation,839.978
Oil imports,Oil,504.287
Oil reserves,Oil,107.703
Oil,Liquid,611.99
Other waste,Solid,56.587
Other waste,Bio-conversion,77.81
Pumped heat,Heating and cooling - homes,193.026
Pumped heat,Heating and cooling - commercial,70.672
Solar PV,Electricity grid,59.901
Solar Thermal,Heating and cooling - homes,19.263
Solar,Solar Thermal,19.263
Solar,Solar PV,59.901
Solid,Agriculture,0.882
Solid,Thermal generation,400.12
Solid,Industry,46.477
Thermal generation,Electricity grid,525.531
Thermal generation,Losses,787.129
Thermal generation,District heating,79.329
Tidal,Electricity grid,9.452
UK land based bioenergy,Bio-conversion,182.01
Wave,Electricity grid,19.013
Wind,Electricity grid,289.366
`


  const timeline = `
timeline
    title History of Social Media Platform
    2002 : LinkedIn
    2004 : Facebook
         : Google
    2005 : YouTube
    2006 : Twitter
`


  const treemapBeta = `
treemap-beta
"Section 1"
    "Leaf 1.1": 12
    "Section 1.2"
      "Leaf 1.2.1": 12
"Section 2"
    "Leaf 2.1": 20
    "Leaf 2.2": 25
`

  const xychartBeta = `
xychart-beta
    title "Sales Revenue"
    x-axis [jan, feb, mar, apr, may, jun, jul, aug, sep, oct, nov, dec]
    y-axis "Revenue (in $)" 4000 --> 11000
    bar [5000, 6000, 7500, 8200, 9500, 10500, 11000, 10200, 9200, 8500, 7000, 6000]
    line [5000, 6000, 7500, 8200, 9500, 10500, 11000, 10200, 9200, 8500, 7000, 6000]
`

  const blockBeta = `
block-beta
columns 1
  db(("DB"))
  blockArrowId6<["&nbsp;&nbsp;&nbsp;"]>(down)
  block:ID
    A
    B["A wide one in the middle"]
    C
  end
  space
  D
  ID --> D
  C --> D
  style B fill:#969,stroke:#333,stroke-width:4px
`

  const C4Context = `
C4Context
    title System Context diagram for Internet Banking System
    Enterprise_Boundary(b0, "BankBoundary0") {
        Person(customerA, "Banking Customer A", "A customer of the bank, with personal bank accounts.")
        Person(customerB, "Banking Customer B")
        Person_Ext(customerC, "Banking Customer C", "desc")

        Person(customerD, "Banking Customer D", "A customer of the bank, <br/> with personal bank accounts.")

        System(SystemAA, "Internet Banking System", "Allows customers to view information about their bank accounts, and make payments.")

        Enterprise_Boundary(b1, "BankBoundary") {
            SystemDb_Ext(SystemE, "Mainframe Banking System", "Stores all of the core banking information about customers, accounts, transactions, etc.")

            System_Boundary(b2, "BankBoundary2") {
                System(SystemA, "Banking System A")
                System(SystemB, "Banking System B", "A system of the bank, with personal bank accounts. next line.")
            }

            System_Ext(SystemC, "E-mail system", "The internal Microsoft Exchange e-mail system.")
            SystemDb(SystemD, "Banking System D Database", "A system of the bank, with personal bank accounts.")

            Boundary(b3, "BankBoundary3", "boundary") {
                SystemQueue(SystemF, "Banking System F Queue", "A system of the bank.")
                SystemQueue_Ext(SystemG, "Banking System G Queue", "A system of the bank, with personal bank accounts.")
            }
        }
    }

    BiRel(customerA, SystemAA, "Uses")
    BiRel(SystemAA, SystemE, "Uses")
    Rel(SystemAA, SystemC, "Sends e-mails", "SMTP")
    Rel(SystemC, customerA, "Sends e-mails to")
`

  const kanban = `
kanban
  Todo
    [Create Documentation]
    docs[Create Blog about the new diagram]
  [In progress]
    id6[Create renderer so that it works in all cases. We also add some extra text here for testing purposes. And some more just for the extra flare.]
  id9[Ready for deploy]
    id8[Design grammar]@{ assigned: 'knsv' }
  id10[Ready for test]
    id4[Create parsing tests]@{ ticket: 2038, assigned: 'K.Sveidqvist', priority: 'High' }
    id66[last item]@{ priority: 'Very Low', assigned: 'knsv' }
  id11[Done]
    id5[define getData]
    id2[Title of diagram is more than 100 chars when user duplicates diagram with 100 char]@{ ticket: 2036, priority: 'Very High'}
    id3[Update DB function]@{ ticket: 2037, assigned: knsv, priority: 'High' }

  id12[Can't reproduce]
    id3[Weird flickering in Firefox]

`

  const packet = `
---
title: "TCP Packet"
---
packet
0-15: "Source Port"
16-31: "Destination Port"
32-63: "Sequence Number"
64-95: "Acknowledgment Number"
96-99: "Data Offset"
100-105: "Reserved"
106: "URG"
107: "ACK"
108: "PSH"
109: "RST"
110: "SYN"
111: "FIN"
112-127: "Window"
128-143: "Checksum"
144-159: "Urgent Pointer"
160-191: "(Options and Padding)"
192-255: "Data (variable length)"
`


  const sequenceDiagram = `
sequenceDiagram
    Alice->>John: Hello John, how are you?
    John-->>Alice: Great!
    Alice-)John: See you later!
`

  const gitGraph = `
gitGraph
    commit
    branch develop
    checkout develop
    commit
    commit
    checkout main
    merge develop
    commit
    branch feature
    checkout feature
    commit
    commit
    checkout main
    merge feature
`

  const erDiagram2 = `
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE-ITEM : contains
    CUSTOMER }|..|{ DELIVERY-ADDRESS : uses
`

  const flowchartTD = `
flowchart TD
    A["<b>Start</b><br/>Initialization Phase"] --> B["Process with a very very long label that should wrap at around 200px width to test sizing"]
    B --> C["<i>Decision?</i><br/>Check conditions<br/>Multiple lines<br/>Ensure height grows properly"]
    C -->|Yes| D["Outcome<br/>Aligned Centered"]
    C -->|No| E["Fallback<br/>Also multiline<br/>Testing foreignObject alignment"]
    D --> F["Final Node<br/>with <u>underlined</u> text"]
    E --> F
`

  const stateDiagramV2T2 = `
stateDiagram-v2
    [*] --> Idle
    Idle --> Processing : "User clicks button with very very very long description text"
    Processing --> Success : "✅ All good"
    Processing --> Error : "❌ Something went wrong<br/>with multiple lines of explanation"
    Error --> Idle : Retry
    Success --> [*]
`

  const gantt = `
gantt
    dateFormat  YYYY-MM-DD
    title Very Complex Project Plan
    section Phase 1
    Task A :a1, 2025-01-01, 30d
    Task B with a very long name that should wrap :a2, after a1, 40d
    section Phase 2
    Another Extremely Long Task Name That Pushes Width :a3, 2025-03-01, 50d
    Short :a4, after a3, 10d
    section Review
    Finalization Meeting With A Lot Of Notes :a5, after a4, 20d
`

  const classDiagram2 = `
classDiagram
    class User {
        <<Entity>>
        +String id
        +String username
        +String emailAddressThatIsExcessivelyLongForTestingPurposes
        +registerWithVeryLongParameterList(paramOne: String, paramTwo: Int, paramThree: Float, paramFour: Map<String, Any>)
    }

    class Order {
        -String orderId
        -DateTime createdAt
        -List<Item> itemsWithLongDescriptionTextToTriggerWrapping
        +calculateTotalWithDiscountsAndTaxesAndFeesAndOtherComplexities()
    }

    User --> Order : places
`

  const list = `
pie title Pets adopted by volunteers
  "Dogs" : 386
  "Cats" : 85
  "Rats" : 15
`

  const quadrantChart = `
quadrantChart
  title Reach and engagement of campaigns
  x-axis Low Reach --> High Reach
  y-axis Low Engagement --> High Engagement
  quadrant-1 We should expand
  quadrant-2 Need to promote
  quadrant-3 Re-evaluate
  quadrant-4 May be improved
  Campaign A: [0.3, 0.6]
  Campaign B: [0.45, 0.23]
  Campaign C: [0.57, 0.69]
  Campaign D: [0.78, 0.34]
  Campaign E: [0.40, 0.34]
  Campaign F: [0.35, 0.78]
`

  const journey = `
journey
    title My working day
    section Go to work
      Make tea: 5: Me
      Go upstairs: 3: Me
      Do work: 1: Me, Cat
    section Go home
      Go downstairs: 5: Me
      Sit down: 5: Me
`

  const gantt2 = `
gantt
  title A Gantt Diagram
  dateFormat YYYY-MM-DD
  section Section
      A task          :a1, 2014-01-01, 30d
      Another task    :after a1, 20d
  section Another
      Task in Another :2014-01-12, 12d
      another task    :24d
`

  const mindmap = `
mindmap
  root((mindmap))
    Origins
      Long history
      ::icon(fa fa-book)
      Popularisation
        British popular psychology author Tony Buzan
    Research
      On effectiveness<br/>and features
      On Automatic creation
        Uses
            Creative techniques
            Strategic planning
            Argument mapping
    Tools
      Pen and paper
      Mermaid
`

  const tests = {
    architectureBeta,
    graphTD,
    stateDiagramV2,
    classDiagram,
    erDiagram,
    radarBeta,
    requirementDiagram,
    sankeyBeta,
    timeline,
    treemapBeta,
    xychartBeta,
    blockBeta,
    C4Context,
    kanban,
    packet,
    sequenceDiagram,
    gitGraph,
    erDiagram2,
    flowchartTD,
    stateDiagramV2T2,
    gantt,
    gantt2,
    classDiagram2,
    list,
    quadrantChart,
    journey,
    mindmap,
  }

  it("renders simple graph TD", async () => {
    const { svg } = await mermaid.render("graph-1", "graph TD; A-->B;")
    expect(svgSnapshot("graph-1", svg)).toBe(svg)
  })

  Object.entries(tests).forEach(([name, code]) => {
    it(`renders ${name}`, async () => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      using _disabledConsoleLog = disableConsoleLog()

      const { svg } = await mermaid.render(name, code)
      expect(svg).toBe(svgSnapshot(name, svg))
    })
  })
})
