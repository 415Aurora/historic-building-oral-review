const { Q, P, N, notes, vocab, more } = {
  "Q": [
    {
      "num": "Q01",
      "t": "总论",
      "kind": "自拟",
      "refs": [
        "02-007",
        "07-024",
        "10-043"
      ],
      "q": "How would you approach the rehabilitation of a historic building?",
      "z": "从哪一步开始？",
      "h": "先价值和建造史，再病因、需求、相容性、复检。",
      "a": "I would first establish what is significant and how the building carries loads. Then I would review alterations, map the damage and test the most plausible causes. I would compare options against the required performance and the amount of original material they retain. After a small trial, I would document the work and plan inspections.",
      "u": "What would make you change your proposal?",
      "v": "Evidence that the damage is still progressing would make me reconsider the cause and the timing of repair."
    },
    {
      "num": "Q02",
      "t": "总论",
      "kind": "自拟",
      "refs": [
        "03-005",
        "07-031",
        "07-032"
      ],
      "q": "How do repair and strengthening differ? Give one example of each.",
      "z": "修复与加固有什么区别？",
      "h": "先说目标，再举同一构件的两个例子。",
      "a": "Repair addresses damage and helps recover lost performance. Strengthening increases capacity or changes the way loads are resisted to meet a defined demand. For a corroded beam, treating the steel and replacing unsound cover are repairs. Adding a properly anchored carbon fibre laminate to increase flexural capacity is strengthening. A project may need both.",
      "u": "Would sealing a crack count as strengthening?",
      "v": "Only if a structural contribution is demonstrated. Surface sealing alone primarily limits ingress."
    },
    {
      "num": "Q03",
      "t": "总论",
      "kind": "自拟",
      "refs": [
        "02-007",
        "07-026",
        "07-027"
      ],
      "q": "How would you tell whether a crack is still active?",
      "z": "怎样判断裂缝是否还在发展？",
      "h": "基线、固定测点、环境、趋势、行动阈值。",
      "a": "I would map the crack, photograph it with a scale and install a gauge at a fixed location. I would repeat readings under recorded temperature, humidity and loading conditions. A seasonal opening that closes again differs from a progressive increase. I would define what change should trigger a review.",
      "u": "What if several cracks appear near one corner?",
      "v": "I would add level and tilt measurements to investigate differential settlement."
    },
    {
      "num": "Q04",
      "t": "总论",
      "kind": "自拟",
      "refs": [
        "02-020",
        "02-022",
        "02-025",
        "02-026"
      ],
      "q": "How can service history inform a reliability assessment?",
      "z": "服役史怎样更新可靠度判断？",
      "h": "存活证据、目标使用期、时变抗力。",
      "a": "If a member survived a known load, that is evidence about its resistance at that time. We can update the resistance distribution by conditioning it on survival. We still need to examine deterioration and define the future service period. A longer period gives more opportunities for an extreme load to occur.",
      "u": "What does a higher target reliability index mean?",
      "v": "For the same reference period and model, it corresponds to a lower target probability of failure."
    },
    {
      "num": "Q05",
      "t": "总论",
      "kind": "自拟",
      "refs": [
        "02-031",
        "02-032",
        "02-033",
        "02-036"
      ],
      "q": "How does the analytical hierarchy process link members to the whole building?",
      "z": "AHP 怎样从构件评到体系？",
      "h": "分层、成对比较、检验、归一、按等级加权。",
      "a": "I would group members by floor, then compare their importance in pairs. After checking the consistency of the judgments, I would combine local weights with floor weights. Summing the weights of members in each safety grade gives a basis for the system rating. The location of a damaged member matters.",
      "u": "Why can a simple count be misleading?",
      "v": "One critical column and one secondary component may have very different consequences of failure."
    },
    {
      "num": "Q06",
      "t": "木结构",
      "kind": "自拟",
      "refs": [
        "01-024",
        "01-025",
        "01-028",
        "01-029"
      ],
      "q": "Compare the Tai-liang and Chuan-dou framing systems.",
      "z": "抬梁与穿斗如何辨认？",
      "h": "柱径、柱距、水平构件、用途。",
      "a": "Tai-liang frames use substantial columns at wider intervals, with beams supporting the roof structure above. They suit large open spaces such as palace halls. Chuan-dou frames use more closely spaced slender columns connected by horizontal ties. They are common in houses. I would look at the framing arrangement before naming the system.",
      "u": "Could masonry appear in a timber frame?",
      "v": "Yes. A timber frame may include masonry or timber panel infill."
    },
    {
      "num": "Q07",
      "t": "木结构",
      "kind": "自拟",
      "refs": [
        "01-031",
        "01-032",
        "01-038"
      ],
      "q": "Why does grain direction matter in a timber connection?",
      "z": "木节点为何要看纹理？",
      "h": "正交各向异性，横纹受压、劈裂。",
      "a": "Timber behaves differently along and across the grain. In the lecture example, tensile strength along the grain was much higher than across it. At a joint, local bearing may crush the wood across the grain, while transverse tension may initiate splitting. I would check the force direction and the remaining section around the mortise.",
      "u": "What would you look for in a straight tenon test?",
      "v": "Tenon fracture, splitting and bending failure of the wooden peg."
    },
    {
      "num": "Q08",
      "t": "木结构",
      "kind": "自拟",
      "refs": [
        "01-040",
        "01-054",
        "01-056",
        "01-057",
        "01-058"
      ],
      "q": "How can a traditional timber building respond to an earthquake?",
      "z": "传统木结构怎样抗震？",
      "h": "斗拱、浮柱脚、填墙各讲一种机制和局限。",
      "a": "Several mechanisms can work together. Sliding at bracket contacts can dissipate energy through friction. A column resting on a stone base may rock or slide. Infill walls can add lateral and torsional resistance. Their contribution depends on contact, restraint and condition. I would check for excessive movement and local crushing before judging the response.",
      "u": "What is the role of the ang in a bracket set?",
      "v": "It acts as a lever supporting the projecting eave purlin."
    },
    {
      "num": "Q09",
      "t": "木结构",
      "kind": "自拟",
      "refs": [
        "01-039",
        "01-050",
        "01-051",
        "02-064"
      ],
      "q": "How would you read a cyclic load–displacement plot?",
      "z": "滞回图怎么看？",
      "h": "坐标、斜率、峰值、环面积、滑移。",
      "a": "First I check the axes, units and displacement amplitude. The slope gives a measure of stiffness, and the peak force indicates resistance. The area enclosed by a complete cycle represents energy dissipated in that cycle. A narrow waist can suggest slip or opening and closing of joints. I would compare cycles at the same amplitude.",
      "u": "What observation might support a slip interpretation?",
      "v": "Relative movement between beam layers would support it."
    },
    {
      "num": "Q10",
      "t": "木结构",
      "kind": "自拟",
      "refs": [
        "01-060",
        "01-062",
        "01-066",
        "01-075"
      ],
      "q": "When would you use ambient vibration testing on a timber pagoda?",
      "z": "木塔何时用环境振动？",
      "h": "环境激励、优缺点、实测范围、排除混杂。",
      "a": "I would use it to establish a baseline with minimal disturbance. Wind and traffic provide the excitation. It is quick and economical, although the signal can be weak. The first frequencies reported for the Yingxian Pagoda were around zero point six to zero point six four hertz. Forced vibration can help identify higher modes.",
      "u": "Does a lower frequency prove damage?",
      "v": "No. A change in mass, restraint or environmental conditions can also shift the frequency."
    },
    {
      "num": "Q11",
      "t": "木结构",
      "kind": "自拟",
      "refs": [
        "02-016",
        "02-017",
        "02-018",
        "02-037",
        "02-042"
      ],
      "q": "How would you investigate decay at the foot of a timber column?",
      "z": "柱脚疑似腐朽怎么查？",
      "h": "湿源、声波筛查、微钻验证、保留健康木材。",
      "a": "I would look for persistent moisture and map visible decay. Sonic tomography can screen the section for unusual wave paths. A limited resistance-drilling profile could then check a suspected void. I would assess the remaining sound wood and the bearing area before choosing local replacement or another repair. The moisture source also needs attention.",
      "u": "Why is resistivity alone inconclusive?",
      "v": "Moisture and ion content can both change the reading."
    },
    {
      "num": "Q12",
      "t": "木结构",
      "kind": "自拟",
      "refs": [
        "02-043",
        "02-047",
        "02-054",
        "02-059"
      ],
      "q": "Would you fill a split or reinforce it with screws?",
      "z": "填缝与自攻螺钉如何选？",
      "h": "填缝目的、跨缝传力、试验边界。",
      "a": "I would first ask whether the split interrupts force transfer. The filling treatment shown in the lecture was given no mechanical benefit. Long self-tapping screws can bridge a split, restrain its growth and share load. Their effectiveness depends on the failure mode and layout. Results from an isolated column do not automatically apply to a whole frame.",
      "u": "How did the three frames perform?",
      "v": "The reported recovery was 50, 86 and 125 percent for the bare, windowed and fully infilled frames respectively."
    },
    {
      "num": "Q13",
      "t": "砌体",
      "kind": "自拟",
      "refs": [
        "03-004",
        "03-005",
        "05-002"
      ],
      "q": "Why might white deposits return after a brick wall is cleaned?",
      "z": "清水砖墙泛白为何反复？",
      "h": "水溶盐随水迁移，蒸发结晶，先控湿。",
      "a": "Water can dissolve salts and carry them towards the surface. As the water evaporates, the salts crystallise and leave a white deposit called efflorescence. I would investigate rainwater disposal and other moisture sources. After dealing with the source, I would test a gentle cleaning method and consider a poultice to reduce soluble salts.",
      "u": "How would you check the result?",
      "v": "I would compare mapped areas over time and look for renewed deposits or surface loss."
    },
    {
      "num": "Q14",
      "t": "砌体",
      "kind": "自拟",
      "refs": [
        "04-002",
        "04-003",
        "05-005"
      ],
      "q": "Explain in-plane and out-of-plane failure in unreinforced masonry.",
      "z": "怎样用方向解释两种倒塌机制？",
      "h": "平行墙面剪切，垂直墙面弯曲，楼墙界面。",
      "a": "For shaking parallel to a wall, the wall can resist load in its plane and develop diagonal or stepped shear cracks. A perpendicular wall bends out of its plane and may overturn if restraint is poor. The same earthquake can produce both mechanisms in different walls. I would check corners and floor supports first.",
      "u": "Why does the top restraint matter?",
      "v": "It changes the effective span and the way lateral inertia forces reach the floor system."
    },
    {
      "num": "Q15",
      "t": "砌体",
      "kind": "自拟",
      "refs": [
        "04-006",
        "04-007"
      ],
      "q": "Would you trust a rebound reading on historic brick?",
      "z": "历史砖回弹数据能直接用吗？",
      "h": "间接量、校准、砖与砌体不可混淆。",
      "a": "A rebound reading is an indirect indicator. In the lecture case, grey bricks gave about 8.35 megapascals by rebound and 6.1 in laboratory compression. The rebound estimate was roughly 37 percent higher. I would calibrate it using representative samples and investigate the mortar and bond separately before assessing the wall.",
      "u": "What was the corresponding red brick comparison?",
      "v": "About 12.72 megapascals by rebound versus 9.1 in the laboratory."
    },
    {
      "num": "Q16",
      "t": "砌体",
      "kind": "自拟",
      "refs": [
        "02-015",
        "04-004",
        "04-005",
        "04-008"
      ],
      "q": "How would you select a field test for an old masonry wall?",
      "z": "怎样按目标选原位试验？",
      "h": "墙、砖、砂浆分开，试验局部性。",
      "a": "I would start with the property I need. A flat-jack arrangement can investigate compressive behaviour. A bed-joint shear test targets sliding resistance, while a penetration test gives an indirect indication of mortar strength. For a diagonal compression test I would record the crack path and use a conversion appropriate to the setup.",
      "u": "What affects a penetration result?",
      "v": "Joint width, moisture and the choice of testing position can affect it."
    },
    {
      "num": "Q17",
      "t": "砌体",
      "kind": "课件报告题",
      "refs": [
        "04-008",
        "04-009"
      ],
      "q": "How could you determine flexural tensile strength normal to the bed joints at a floor–wall interface in situ?",
      "z": "楼板与墙体交界处垂直灰缝的弯拉强度如何测？",
      "h": "明确界面，扳手法或自平衡侧向加载，破坏弯矩，适用性。",
      "a": "I would first identify the interface and the direction of tension. For a suitable accessible joint, a bond wrench can apply a measured bending moment. I would record the failure load, lever arm, effective section and failure plane. If the floor restraint prevents that setup, I would investigate a self-balancing lateral loading arrangement that represents the actual boundary conditions.",
      "u": "What if the brick breaks first?",
      "v": "The result reflects failure of the unit. It cannot be reported as a direct measurement of joint bond strength."
    },
    {
      "num": "Q18",
      "t": "砌体",
      "kind": "课件报告题",
      "refs": [
        "05-010",
        "05-011",
        "05-017",
        "06-009"
      ],
      "q": "How would you improve the connection between longitudinal and transverse walls?",
      "z": "如何改善纵横墙连接？",
      "h": "查咬槎与裂缝、角部拉结、圈梁和构造柱、锚入可靠处。",
      "a": "I would check whether the walls are bonded at the corner and whether the joint has opened. Depending on the substrate, ties across the junction or a continuous ring beam connected to tie columns could help the walls work together. The corner detail at Southwest Dormitory No. 1 is a useful example. I would verify anchorage in sound masonry.",
      "u": "Could local strengthening introduce a new problem?",
      "v": "Yes. A very stiff local detail may concentrate stress in adjacent weak masonry."
    },
    {
      "num": "Q19",
      "t": "砌体",
      "kind": "课件报告题",
      "refs": [
        "04-003",
        "05-012",
        "05-017",
        "06-005",
        "06-006"
      ],
      "q": "How would you improve the connection between a floor slab and its supporting walls?",
      "z": "如何改善楼板与支承墙的连接？",
      "h": "支承长度、滑移、锚固、楼盖传力、增加自重。",
      "a": "I would inspect bearing length, existing anchors and signs of sliding. The floor needs a continuous path for horizontal forces as well as vertical support. Ties or an anchored ring beam may provide restraint. For a timber floor I would also check diaphragm action. Replacing it with a concrete slab changes the mass and stiffness, so I would reassess the walls.",
      "u": "Would strengthening the floor alone solve the problem?",
      "v": "The interface still has to transfer the force. A strong floor can separate from a poorly anchored wall."
    },
    {
      "num": "Q20",
      "t": "砌体",
      "kind": "看图",
      "refs": [
        "06-003",
        "06-007",
        "06-008"
      ],
      "q": "What different roles do steel angles and a reinforced mortar overlay play in the dormitory?",
      "z": "西南一楼角钢与网筋砂浆各做什么？",
      "h": "洞边、独立墙、整片墙分别说。",
      "a": "Around a new opening, steel angles can help redirect forces around the missing masonry. Around the freestanding wall, the angles provide restraint against collapse. A reinforced mortar overlay works over a larger wall area and can improve shear resistance if it is properly connected. I would distinguish these three purposes when describing the photographs.",
      "u": "What would you check behind the overlay?",
      "v": "The condition of the original brickwork, surface preparation and the connections between layers."
    },
    {
      "num": "Q21",
      "t": "砌体",
      "kind": "自拟",
      "refs": [
        "05-013",
        "05-015"
      ],
      "q": "How did wall geometry affect the cavity-wall tests?",
      "z": "空斗墙几何改变了什么？",
      "h": "高宽比和洞高分开说，剪切转弯曲。",
      "a": "As the height-to-width ratio increased, the tested walls carried less load but reached larger ultimate displacements. Failure shifted from shear towards bending. Taller openings also reduced shear capacity and energy dissipation, and bending of the side piers became more important. These observations help explain why the strengthening layout should follow the failure mode.",
      "u": "What did the X-shaped strips achieve?",
      "v": "In the reported tests they improved seismic performance. The effect of vertical strips still required investigation."
    },
    {
      "num": "Q22",
      "t": "混凝土",
      "kind": "自拟",
      "refs": [
        "07-007",
        "07-015",
        "07-017"
      ],
      "q": "Why does construction history matter when assessing a reinforced concrete floor?",
      "z": "历史楼盖先查什么？",
      "h": "体系、光圆钢筋、锚固、冲切。",
      "a": "An early floor may have plain bars, unfamiliar anchorage or a proprietary arrangement. I would compare historical drawings with a reinforcement survey and selective opening-up. In a beam-supported floor I would trace the load through the beams. In a flat slab I would examine the slab–column region for punching shear.",
      "u": "Why are mushroom heads relevant?",
      "v": "They enlarge the support region and affect the way shear is transferred to the column."
    },
    {
      "num": "Q23",
      "t": "混凝土",
      "kind": "自拟",
      "refs": [
        "07-022",
        "07-023",
        "07-031"
      ],
      "q": "How do carbonation and chlorides lead to corrosion of reinforcement?",
      "z": "碳化和氯盐如何引起锈蚀？",
      "h": "高碱钝化、两条失钝路径、水氧、锈胀。",
      "a": "The alkaline pore solution normally keeps steel passive. Carbonation lowers the pH. Chlorides can break down the passive film locally even when the concrete is still alkaline. With sufficient moisture and oxygen, corrosion can continue. Expanding corrosion products can crack the cover and cause spalling. I would compare the depth of carbonation and chloride profiles with the actual cover.",
      "u": "What does phenolphthalein tell you?",
      "v": "It indicates a pH transition. It does not directly measure the corrosion rate or chloride content."
    },
    {
      "num": "Q24",
      "t": "混凝土",
      "kind": "自拟",
      "refs": [
        "02-010",
        "02-011",
        "02-012",
        "07-024",
        "07-025"
      ],
      "q": "How would you combine non-destructive testing and sampling?",
      "z": "如何结合无损和取样？",
      "h": "表面、内部、直接样本验证。",
      "a": "I would first map visible defects. Rebound readings help compare surface hardness, and ultrasonic pulse velocity can reveal differences in uniformity or possible discontinuities. I would then select representative cores from typical and suspect areas to check the interpretation. Sampling locations should avoid damaging important reinforcement or heritage features.",
      "u": "When could a load test help?",
      "v": "When a specific behaviour remains uncertain and a specialist can define loading stages, measurements and stop criteria."
    },
    {
      "num": "Q25",
      "t": "混凝土",
      "kind": "自拟",
      "refs": [
        "07-032",
        "07-033",
        "07-034",
        "07-041"
      ],
      "q": "Compare externally bonded and near-surface mounted FRP.",
      "z": "外贴与近表面嵌贴怎样选？",
      "h": "贴面或开槽，基材、净保护层、端部，防火。",
      "a": "Externally bonded sheets or plates are attached to the prepared surface. Near-surface mounted strips sit in grooves within the concrete cover. Grooves can give some physical protection, but I would first locate the reinforcement and check the available cover. Both systems depend on a sound substrate, force development and anchorage. Fire and temperature exposure also matter.",
      "u": "What is a reason to reject grooves?",
      "v": "They might cut existing bars or remove a significant historic surface."
    },
    {
      "num": "Q26",
      "t": "混凝土",
      "kind": "看图",
      "refs": [
        "07-039",
        "07-038",
        "07-040"
      ],
      "q": "What did the low-strength concrete beam tests teach us about FRP strengthening?",
      "z": "低强梁图中有哪些加固后破坏模式？",
      "h": "低强基底、破坏顺序、长期效应。",
      "a": "The beam series used concrete with a reported strength of 10.1 megapascals. The figures show concrete peeling, partial fibre rupture, cover separation and concrete crushing. The peak force alone would hide these differences. I would check how the laminate is anchored and whether the substrate can develop the force. Under sustained load, deflection and steel stress may govern.",
      "u": "Why add a U-shaped strip?",
      "v": "It can help transfer force near the laminate end and restrain separation. Its effectiveness still requires verification."
    },
    {
      "num": "Q27",
      "t": "铁与钢",
      "kind": "课堂讨论",
      "refs": [
        "08-011",
        "08-023",
        "08-024",
        "08-025"
      ],
      "q": "What evidence would confirm the material identification?",
      "z": "怎样确认是铸铁、熟铁还是钢？",
      "h": "年代、形态、连接都只是线索，成分金相验证。",
      "a": "I would combine the date, section shape, surface and connection details. Mould lines and integral ends suggest casting. Hammer marks or forge welds may indicate wrought iron. Rivets occur in both wrought iron and steel. I would confirm a critical identification with representative chemical and metallographic tests, and test mechanical properties where necessary.",
      "u": "Can the material change within one frame?",
      "v": "Yes. A cast iron column can support a wrought iron beam, and a later repair may introduce steel."
    },
    {
      "num": "Q28",
      "t": "铁与钢",
      "kind": "课堂讨论",
      "refs": [
        "08-032",
        "08-033",
        "08-035",
        "08-037"
      ],
      "q": "Where does water remain, and how can it leave?",
      "z": "积水在哪里，怎样排出？",
      "h": "搭接缝、包埋端、锈胀、排水与剩余厚度。",
      "a": "I would inspect crevices between built-up plates, sheltered ledges and metal ends embedded in masonry. Trapped moisture promotes corrosion. Expanding rust can separate plates or crack the surrounding masonry. I would trace the entry route, restore drainage and measure the remaining sound section before specifying a coating.",
      "u": "Can you rely on the external profile of cast iron?",
      "v": "No. Graphitic residues can preserve the outline even after metal has been lost."
    },
    {
      "num": "Q29",
      "t": "铁与钢",
      "kind": "自拟",
      "refs": [
        "08-037",
        "08-039",
        "08-040"
      ],
      "q": "Which test would you choose for a suspected crack in historic metalwork?",
      "z": "渗透、磁粉、超声怎样选？",
      "h": "开口、铁磁、内部反射和校准。",
      "a": "For a surface-breaking crack I could use dye penetrant testing on a clean, compatible surface. For ferromagnetic material, magnetic particles can reveal leakage fields around surface or near-surface flaws. For internal interfaces or remaining thickness I would consider calibrated ultrasound. Geometry and material structure affect the interpretation.",
      "u": "Why investigate the paint first?",
      "v": "It may conceal defects, preserve significant evidence or contain hazardous pigments."
    },
    {
      "num": "Q30",
      "t": "铁与钢",
      "kind": "课堂讨论",
      "refs": [
        "08-028",
        "08-047",
        "08-049"
      ],
      "q": "How does the repair transfer force into sound original material?",
      "z": "铸铁冷修如何传力？",
      "h": "跨过缺陷，传入健全部位，局部应力与余厚。",
      "a": "A bridging plate takes force through fasteners on one side of the defect, carries it across the break and transfers it back on the other side. Metal stitching uses locks or pins that engage the casting mechanically. Both require enough sound material around the holes. I would also check local tension because cast iron has limited tensile ductility.",
      "u": "Why might you avoid welding?",
      "v": "Thermal gradients and restraint can produce cracking, especially when the material and weldability are uncertain."
    },
    {
      "num": "Q31",
      "t": "铁与钢",
      "kind": "课堂讨论",
      "refs": [
        "08-030",
        "08-042",
        "08-046"
      ],
      "q": "How will the structure remain stable during the work?",
      "z": "拆换铆钉期间怎样维持稳定？",
      "h": "现有传力、临时支承、分步参与、检查。",
      "a": "I would trace the forces through the existing joint and identify what restraint would be lost. Temporary supports or bracing may be needed before releasing a connection. I would plan a staged sequence, verify that each replacement can engage, and monitor movement before proceeding. The condition of the holes and plates also needs recording.",
      "u": "Will a new member automatically take the existing dead load?",
      "v": "Its share depends on stiffness and on the load present when it is engaged."
    },
    {
      "num": "Q32",
      "t": "铁与钢",
      "kind": "自拟",
      "refs": [
        "08-051",
        "08-057",
        "08-058",
        "08-059"
      ],
      "q": "How would you select and inspect a protective paint system?",
      "z": "钢构防护涂层如何选和验？",
      "h": "保护旧层证据、基面、三层各司其职、验膜厚。",
      "a": "I would investigate the old paint, exposure and moisture source. After a cleaning trial I would check cleanliness and surface profile. The primer contacts the metal, intermediate coats build protection, and the finish resists exposure and provides colour. I would check compatibility, stripe-coat difficult edges and record wet and dry film thickness.",
      "u": "Can a rust converter recover lost capacity?",
      "v": "It can treat some remaining corrosion products. It cannot replace missing metal."
    },
    {
      "num": "Q33",
      "t": "铁与钢",
      "kind": "课堂讨论",
      "refs": [
        "08-062",
        "08-063",
        "08-064",
        "08-065"
      ],
      "q": "Which conclusions are supported at specimen and bridge scale in the Corona case?",
      "z": "Corona 桥的试件证据能说明什么？",
      "h": "四点弯曲、夏比吸能、数值假设、现场复检。",
      "a": "Four-point bending compares the flexural response of notched cast iron specimens. Charpy tests compare absorbed impact energy. Those results help evaluate aramid fibre reinforcement under test conditions. At bridge scale, impact mass, velocity, contact, supports and bond behaviour enter the model. I would check field preparation and curing, then monitor the interface against a baseline.",
      "u": "Would you claim the bridge is impact-proof?",
      "v": "No. The tests address specific scenarios and leave uncertainty about other impacts and long-term bond quality."
    },
    {
      "num": "Q34",
      "t": "迁移",
      "kind": "自拟",
      "refs": [
        "09-003",
        "09-027",
        "09-029",
        "09-059"
      ],
      "q": "How is the load carried during a whole-building move?",
      "z": "整体平移时重量传到哪里？",
      "h": "原承重件→平台→滚轴→轨道→托梁与地基。",
      "a": "Before the move I would check the structure, the soil along the route and the receiving foundation. During a roller move, the platform picks up loads from the original walls or columns. The loads pass through rollers to tracks, supporting beams and the ground. The platform also distributes horizontal forces. I would monitor differential movement throughout the transfer.",
      "u": "Why must the platform be stiff?",
      "v": "Unequal support movement can distort the superstructure and crack brittle finishes."
    },
    {
      "num": "Q35",
      "t": "迁移",
      "kind": "自拟",
      "refs": [
        "09-050",
        "09-052",
        "09-057",
        "09-058"
      ],
      "q": "Compare rolling, sliding and wheeled relocation systems.",
      "z": "滚动、滑动和轮式怎样比较？",
      "h": "支承方式与驱动力分两组。",
      "a": "Rollers give low resistance but may deform under high bearing loads. Sliding can be steady and smooth, although friction is higher. Wheeled transport is useful over longer routes, with specialised modular transporters for very heavy loads. I would choose the support system separately from the driving method, which can involve pushing or pulling.",
      "u": "Why is pushing difficult over a long distance?",
      "v": "The reaction arrangement behind the jack has to be renewed as the building advances."
    },
    {
      "num": "Q36",
      "t": "迁移",
      "kind": "自拟",
      "refs": [
        "09-053",
        "09-054",
        "09-055",
        "09-056"
      ],
      "q": "Estimate the traction for a weight of 10,000 kilonewtons, a friction coefficient of 0.04 and a correction factor of 1.5.",
      "z": "按课件公式估算牵引力。",
      "h": "F=kfG，乘出600 kN。先分清启动和运行。",
      "a": "Using the lecture model, I multiply the correction factor by the friction coefficient and the building weight. One point five times zero point zero four times ten thousand gives six hundred kilonewtons. This is an estimate. I would check whether the selected coefficient represents starting or running conditions before adding any allowance.",
      "u": "Why might a laboratory coefficient be too low?",
      "v": "Field tracks and rollers differ in flatness, diameter, contact pressure and friction conditions."
    },
    {
      "num": "Q37",
      "t": "迁移",
      "kind": "自拟",
      "refs": [
        "09-007",
        "09-064",
        "09-068",
        "09-069"
      ],
      "q": "Compare the Shanghai temple move with the Xiamen terminal move.",
      "z": "玉佛寺和厦门车站最关键的差别是什么？",
      "h": "直移与转向，不同半径不同路程。",
      "a": "The main hall of the Jade Buddha Temple moved 30.66 metres north and was raised by 1.05 metres. The Xiamen terminal had to turn through ninety degrees. A point farther from the centre of rotation travels a longer arc. The challenge is to coordinate all supports so the building follows the intended geometry without distortion.",
      "u": "Does synchronisation mean equal travel at all points?",
      "v": "For rotation, the points follow the same angular movement but their linear travel depends on radius."
    },
    {
      "num": "Q38",
      "t": "饰面",
      "kind": "看图原题",
      "refs": [
        "10-086",
        "10-002",
        "10-087"
      ],
      "q": "Look at the university gate. What would you investigate before restoring it?",
      "z": "同济校门五问合练。",
      "h": "身份、材质、现象、方法说明、许可。",
      "a": "I would check the heritage register and records before claiming a protected status. The photograph suggests a grey finish, but I would inspect the layers and aggregate before naming it. I would map staining, cracks and possible detachment, then investigate moisture. My method statement would describe trials, compatible repairs and acceptance checks. I would confirm the permissions required before physical work.",
      "u": "Can the photograph prove that this is Shanghai plaster?",
      "v": "No. I would look for exposed aggregate, binder and layer evidence, and check the repair history."
    },
    {
      "num": "Q39",
      "t": "饰面",
      "kind": "自拟",
      "refs": [
        "10-043",
        "10-044",
        "10-071"
      ],
      "q": "Can a later layer of plaster have heritage value?",
      "z": "后加抹灰值得保留吗？",
      "h": "历史事件、工艺、分层、局部试验。",
      "a": "Yes. A later layer may record an important event, a change of use or a traditional repair technique. I would investigate the sequence of layers and compare it with documentary evidence. Before exposing an earlier finish, I would weigh the information gained against the evidence lost and consider a small investigation area.",
      "u": "Give an example of preventive conservation.",
      "v": "Keeping gutters and downpipes clear can reduce repeated wetting of a historic façade."
    },
    {
      "num": "Q40",
      "t": "饰面",
      "kind": "自拟",
      "refs": [
        "10-057",
        "10-064",
        "10-073",
        "10-074"
      ],
      "q": "What is Shanghai plaster, and how is its texture produced?",
      "z": "水刷石是什么、如何成形？",
      "h": "胶凝料、骨料、初凝前洗浆、三层与例外。",
      "a": "Shanghai plaster is an exposed-aggregate finish. A mineral binder holds stone or glass particles. Before the initial set, the surface paste is washed away to reveal the aggregate. A typical system has a base coat, a bonding layer and a top coat over the substrate. Local examples can have fewer layers, which may help us understand their history.",
      "u": "How does it differ from terrazzo?",
      "v": "Washing exposes the aggregate in Shanghai plaster. Grinding and polishing expose it in terrazzo."
    },
    {
      "num": "Q41",
      "t": "饰面",
      "kind": "自拟",
      "refs": [
        "10-068",
        "10-075",
        "10-081",
        "10-082"
      ],
      "q": "How would you conserve a hollow area of Shanghai plaster at the consulate?",
      "z": "领事馆水刷石空鼓怎么处理？",
      "h": "先判风险与原因，稳定、注浆、局补、验证相容。",
      "a": "I would map the hollow area, check its stability and trace water entry or corrosion. If the original layer can be retained, the case proposal considers local restraint and compatible injection. Detached pieces may be reinstated. For a missing patch I would match the aggregate, binder and texture on a trial panel and verify compatibility with the base coat.",
      "u": "Why might a stronger patch be undesirable?",
      "v": "A stiff patch can concentrate stress in the adjacent weaker historic material."
    },
    {
      "num": "Q42",
      "t": "饰面",
      "kind": "自拟",
      "refs": [
        "05-001",
        "10-051",
        "10-082"
      ],
      "q": "Why was pressure washing excluded in the Shanghai consulate proposal?",
      "z": "课件有压力水洗，为何领事馆不用？",
      "h": "通用方法和特定基材分开，古锈、清洁试验、盐。",
      "a": "A general list of cleaning methods is only a starting point. On weathered exposed aggregate, a strong jet may remove weakened binder or alter the historic surface. The consulate proposal favoured steam and a modified poultice to reduce dirt and soluble salts while retaining the patina. I would judge a trial by material loss as well as cleanliness.",
      "u": "What should be addressed before cleaning?",
      "v": "Water entry, blocked gutters, vegetation and the causes of biological growth."
    }
  ],
  "P": [
    {
      "i": 1,
      "j": 1,
      "key": "01-001",
      "title": "中国传统木结构概论、检测与加固（一）",
      "zh": "同济大学宋晓滨",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 2,
      "key": "01-002",
      "title": "区域分布",
      "zh": "先用中国地图定位不同建造传统。",
      "en": [],
      "extra": "The map places the architectural examples in their regional context.",
      "img": ""
    },
    {
      "i": 1,
      "j": 3,
      "key": "01-003",
      "title": "地方材料",
      "zh": "北京、南宁用木，南京用砌体，西藏、陕西用土，福建用石。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 4,
      "key": "01-004",
      "title": "夏商周至战国",
      "zh": "方形土基、版筑土墙、石础木柱、曲面屋顶、方院及方城。图示河姆渡遗址及版筑。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 5,
      "key": "01-005",
      "title": "秦（前221—前206）",
      "zh": "大型宫殿用铜和珠宝装饰，课件以阿房宫为例。土坯建造与防御北方入侵的长城。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 6,
      "key": "01-006",
      "title": "汉（前206—公元220）",
      "zh": "城市周长可达30公里，水系围城，城门接石桥。课件列长安六宫、九市、八街及宗教高层木构。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 7,
      "key": "01-007",
      "title": "六朝",
      "zh": "宫殿、太庙、楼阁、皇家猎场、佛塔与石窟并兴，山西云冈石窟为例。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 8,
      "key": "01-008",
      "title": "隋唐",
      "zh": "兴建新城，住宅开间受等级约束。佛道建筑兴盛，部分建筑向砖石发展。图为长安宫城和城门。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 9,
      "key": "01-009",
      "title": "五代宋辽金",
      "zh": "独乐寺观音阁与应县木塔。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 10,
      "key": "01-010",
      "title": "地方实例",
      "zh": "福建传统民居。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 11,
      "key": "01-011",
      "title": "元明清",
      "zh": "以北京为都城，图示城市布局。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 12,
      "key": "01-012",
      "title": "牌坊",
      "zh": "比较石牌坊与木牌坊。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 13,
      "key": "01-013",
      "title": "住宅",
      "zh": "对照砌体住宅与砖木混合住宅。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 14,
      "key": "01-014",
      "title": "福建木拱桥",
      "zh": "万安木拱廊桥。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 15,
      "key": "01-015",
      "title": "民国时期",
      "zh": "上海里弄和石库门体现砖木混合建造。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 16,
      "key": "01-016",
      "title": "近代上海",
      "zh": "混凝土框架与外滩8号钢混合框架等新体系。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 17,
      "key": "01-017",
      "title": "两项影响因素",
      "zh": "一是材料及相应建造技术，二是人与环境关系的思想观念。图中欧洲教堂与住宅供对照。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 18,
      "key": "01-018",
      "title": "观念与传承",
      "zh": "讲者认为顺应自然生灭使人接受木材和重建，节俭观念、规制与师徒口传也影响创新和技术记录。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 19,
      "key": "01-019",
      "title": "木材主导",
      "zh": "发挥木材力学性能并赋予美感，例如月梁和梭柱。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 20,
      "key": "01-020",
      "title": "石作局限",
      "zh": "课件归纳为沿用木作思路和灰浆找平缓冲不足。接触面不平会使石材局部开裂。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 21,
      "key": "01-021",
      "title": "地形剖面",
      "zh": "从喜马拉雅山、青藏高原经横断山、四川盆地、长江中下游至太平洋。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 22,
      "key": "01-022",
      "title": "气候分区",
      "zh": "结合季风和横断山观察东北、华北及南方的环境差异。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 23,
      "key": "01-023",
      "title": "三种木构形式",
      "zh": "井干式、梁柱框架式、干栏式。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 24,
      "key": "01-024",
      "title": "梁柱体系",
      "zh": "分抬梁式和穿斗式。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 25,
      "key": "01-025",
      "title": "抬梁式",
      "zh": "柱粗、柱距大，宫殿常用。图识月梁、阑额。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 26,
      "key": "01-026",
      "title": "抬梁式构架",
      "zh": "看图辨认较大的无柱空间及粗大柱子。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 27,
      "key": "01-027",
      "title": "穿斗式",
      "zh": "多见于民居。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 28,
      "key": "01-028",
      "title": "穿斗式构架",
      "zh": "柱子较细且密，穿枋串联各柱。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 29,
      "key": "01-029",
      "title": "穿斗式填充",
      "zh": "木框架可混用砌体和木板填充。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 30,
      "key": "01-030",
      "title": "常用树种",
      "zh": "杉木速生、刚度低，松木刚度较高且用途广，楠木优质昂贵。榉、柏类及桂木等多为小规格。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 31,
      "key": "01-031",
      "title": "方向与受力",
      "zh": "课件所列综合排序为楠木、杉木、松木。试验区分顺纹与横纹拉压以及剪切，排序不能替代分项测试。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 32,
      "key": "01-032",
      "title": "非洲花梨木项目试验",
      "zh": "表列试件数、均值、标准差、变异系数和含水率。纵、径、弦向弹性模量均值分别为15207、1977、1450 MPa，抗拉强度为101.99、3.53、2.83 MPa。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 33,
      "key": "01-033",
      "title": "损伤弹塑性模型",
      "zh": "区分纵向、径向、弦向，描述拉压差异、塑性变形、硬化及软化。",
      "en": [],
      "extra": "Wood is orthotropic. Its longitudinal, radial and tangential responses differ.",
      "img": ""
    },
    {
      "i": 1,
      "j": 34,
      "key": "01-034",
      "title": "损伤起始与演化",
      "zh": "节疤使有效承载截面改变。区分有效应力与柯西应力，用三个方向的损伤变量修正刚度矩阵。",
      "en": [],
      "extra": "Damage reduces the effective load-bearing area and changes stiffness.",
      "img": ""
    },
    {
      "i": 1,
      "j": 35,
      "key": "01-035",
      "title": "损伤判据",
      "zh": "分方向判断拉伸损伤，部分判据计入剪应力。超过阈值后损伤发展，卸载刚度由 E₀ 降为 (1−d)E₀。",
      "en": [],
      "extra": "The unloading slope falls as damage develops.",
      "img": ""
    },
    {
      "i": 1,
      "j": 36,
      "key": "01-036",
      "title": "梁柱榫卯",
      "zh": "直榫和燕尾榫。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 37,
      "key": "01-037",
      "title": "直榫试验",
      "zh": "区分平面内和面外受弯装置。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 38,
      "key": "01-038",
      "title": "破坏模式",
      "zh": "榫头断裂、榫头劈裂、木销受弯破坏。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 39,
      "key": "01-039",
      "title": "弯矩–转角曲线",
      "zh": "对比两个方向的初始斜率、峰值及峰后下降。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 40,
      "key": "01-040",
      "title": "斗拱",
      "zh": "外檐柱顶的昂按杠杆原理承托挑出的檐檩。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 41,
      "key": "01-041",
      "title": "斗拱构造",
      "zh": "识别外檐柱顶各层构件的搭接。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 42,
      "key": "01-042",
      "title": "斗拱试验",
      "zh": "图示无昂试件的加载装置。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 43,
      "key": "01-043",
      "title": "竖向加载",
      "zh": "观察斗拱各层的变形和局部破坏。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 44,
      "key": "01-044",
      "title": "试验结果",
      "zh": "对照荷载–位移曲线和三维计算模型。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 45,
      "key": "01-045",
      "title": "单体与组合",
      "zh": "比较单攒斗拱与多攒组合的连接方式。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 46,
      "key": "01-046",
      "title": "组合体 D1",
      "zh": "较高竖向荷载下施加往复水平力，观察开裂及剪切变形。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 47,
      "key": "01-047",
      "title": "梁柱框架",
      "zh": "双层木板填充，比较有窗洞和无窗洞两种构造。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 48,
      "key": "01-048",
      "title": "试验现场",
      "zh": "观察加载设备、木框架及双层填板的相对位置。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 49,
      "key": "01-049",
      "title": "三组对比",
      "zh": "空框架、开洞填充和无洞填充。损伤包括柱脚破坏、断榫、卯口劈裂、盖梁压溃、填板倾斜或脱落。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 50,
      "key": "01-050",
      "title": "通用滞回模型",
      "zh": "用正负向弹性极限、切线刚度、控制点及极限位移和力定义骨架与卸载路径。注意表中 k₀ 比值疑似写反，按 kN/mm 应读 ΔF/Δd。",
      "en": [],
      "extra": "The initial slope of a force–displacement curve gives stiffness. The area inside a full loop represents energy dissipated in that cycle.",
      "img": ""
    },
    {
      "i": 1,
      "j": 51,
      "key": "01-051",
      "title": "斗拱拟合",
      "zh": "D1、D2 数值与试验滞回环对比，注意梁层间滑移。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 52,
      "key": "01-052",
      "title": "框架拟合",
      "zh": "三榀框架的荷载–位移曲线及Ⅱ型卸载路径。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 53,
      "key": "01-053",
      "title": "塔的平面",
      "zh": "比较木塔、砌体塔的方形、八角形、六角形平面。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 54,
      "key": "01-054",
      "title": "生起与侧脚",
      "zh": "柱列逐步升高、柱身向内倾斜有利于侧向稳定。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 55,
      "key": "01-055",
      "title": "斗拱层隔振",
      "zh": "定位上部质量与下部柱架之间的斗拱层。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 56,
      "key": "01-056",
      "title": "斗拱层机制",
      "zh": "夹紧力影响摩擦，构件间相对滑移可以耗能。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 57,
      "key": "01-057",
      "title": "浮放柱脚",
      "zh": "木柱置于石础上，可能摩擦滑移或绕接触边缘摇摆，重心位置影响复位。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 58,
      "key": "01-058",
      "title": "填充墙作用",
      "zh": "应县木塔砌体墙与宝山塔木墙提供抗侧和抗扭作用。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 59,
      "key": "01-059",
      "title": "应县木塔风险",
      "zh": "整体倾斜与扭转是两大风险，局部还可见横纹受压损伤。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 60,
      "key": "01-060",
      "title": "动力试验",
      "zh": "环境振动来自风、交通和使用活动，快速经济无损但信噪比低。强迫振动有助识别高阶模态，代价是费用、时间和许可。另有振动台试验。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 61,
      "key": "01-061",
      "title": "测试流程",
      "zh": "加速度计采集信号，经频谱分析识别频率、阻尼等。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 62,
      "key": "01-062",
      "title": "应县木塔实测",
      "zh": "多组环境振动试验一阶频率约0.60–0.64 Hz。表中一组扭转频率为0.68 Hz，注意方向和来源。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 63,
      "key": "01-063",
      "title": "缩尺模型",
      "zh": "长度比1/5，应力与弹性模量比1，加速度比2，重力比1。附加质量按楼层、平座和屋檐分配。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 64,
      "key": "01-064",
      "title": "模型细部",
      "zh": "首层、二层、斗拱连接和外檐柱。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 65,
      "key": "01-065",
      "title": "可见损伤",
      "zh": "斗块受压损伤及榫卯拔出。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 66,
      "key": "01-066",
      "title": "层间响应",
      "zh": "比较层剪力–层间位移滞回与输入强度。图中识别频率随输入增强总体降低。",
      "en": [],
      "extra": "The identified frequencies fall as the input intensity increases in these tests.",
      "img": ""
    },
    {
      "i": 1,
      "j": 67,
      "key": "01-067",
      "title": "Chen 等建模",
      "zh": "对照塔体模型及南北、东西向沿高度的响应分布。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 68,
      "key": "01-068",
      "title": "Wu 等建模",
      "zh": "用集中质量和层间剪切弹簧简化塔体，以实测时程校核计算结果。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 69,
      "key": "01-069",
      "title": "民居模型",
      "zh": "1∶2 砖木住宅，包含客厅、卧室、厨餐厅、砌体山墙和木板墙。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 70,
      "key": "01-070",
      "title": "振动台工况",
      "zh": "观察8度罕遇地震下的结构响应。这里的度指设防烈度语境，不能说成震级8级。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 71,
      "key": "01-071",
      "title": "民居损伤",
      "zh": "砌体墙倾斜和压碎、木销挤压、节点及柱开裂、楼板弯曲、窗铰链断裂。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 72,
      "key": "01-072",
      "title": "层间位移",
      "zh": "对照上海人工波、El Centro 波、汶川波在两方向上柱脚、楼层、檐口和屋脊的响应。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 73,
      "key": "01-073",
      "title": "施工监测",
      "zh": "仿唐木塔施工全过程观测。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 74,
      "key": "01-074",
      "title": "施工构件",
      "zh": "带窗洞木墙、栏杆、厚重屋瓦与楼面板。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 75,
      "key": "01-075",
      "title": "频率与阻尼时程",
      "zh": "按核心框架、外部构件、楼板、塔顶、木墙和铺瓦进程对照东西与南北向变化。需同时考虑质量和刚度变化。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 1,
      "j": 76,
      "key": "01-076",
      "title": "结束页",
      "zh": "同济大学结构工程系宋晓滨教授。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 1,
      "key": "02-001",
      "title": "中国传统木结构检测与鉴定",
      "zh": "同济大学宋晓滨",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 2,
      "key": "02-002",
      "title": "失养的后果",
      "zh": "外观劣化，变形或开裂引发担忧，后期大修或提前更换成本上升，承载力和价值降低，甚至危及使用者与周围人员。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 3,
      "key": "02-003",
      "title": "维护检测的目的",
      "zh": "核实安全与使用功能，识别隐患和误用，避免严重劣化、延长寿命，监测环境影响，反馈给设计、施工与业主，为预防措施提供依据。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 4,
      "key": "02-004",
      "title": "FEMA 视角",
      "zh": "判断现用途或拟定用途是否合适。常见时点为改造或购买前、构架劣化或损坏后、灾后，找出需提升的薄弱点。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 5,
      "key": "02-005",
      "title": "课件所引地方标准",
      "zh": "明显老化、倾斜、开裂、变形、腐蚀、邻近施工、改扩建、迁移、用途或环境变化、历史建筑保护、安全争议或报告、灾后及超设计年限续用时均可能需要鉴定。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 6,
      "key": "02-006",
      "title": "参考文件",
      "zh": "ASCE 11 讨论结构状况，ASCE 30 讨论围护，ASTM E2018 讨论房产基线调查。另列 GB 55021、GB 50292 和上海既有建筑检测鉴定规程。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 7,
      "key": "02-007",
      "title": "八步流程",
      "zh": "搜集资料及初勘→制订计划→现场详检→数据及必要的结构分析→补勘→编报告→必要时评审→正式出具。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 8,
      "key": "02-008",
      "title": "变形检测",
      "zh": "沉降、倾斜和扭曲是重要指标。通过建筑底部测点的水准观测确定沉降，可用电子水平仪等测墙体垂直度。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 9,
      "key": "02-009",
      "title": "混凝土目检",
      "zh": "下挠、裂缝、剥落、徐变表现及泛碱。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 10,
      "key": "02-010",
      "title": "回弹法",
      "zh": "方便快速的无损方法，通过表面回弹间接推定抗压强度。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 11,
      "key": "02-011",
      "title": "超声脉冲速度",
      "zh": "评估均匀性和完整性，绘制相对强度分布，检查裂缝、保护层脱层及表面裂缝深度。可与回弹联合。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 12,
      "key": "02-012",
      "title": "钻芯法",
      "zh": "取样测原位混凝土抗压、劈裂抗拉或抗弯性能。用于低强度、异常损伤或老结构。课件所列方法不适用于喷射混凝土芯样。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 13,
      "key": "02-013",
      "title": "钢筋定位",
      "zh": "电磁仪利用钢筋对磁场的影响，直径与保护层厚度需约束其中之一。X 或 γ 射线可定位，后者还可查空洞及直径。课件提示厚度超过12英寸时受限且有辐射风险。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 14,
      "key": "02-014",
      "title": "钢焊缝",
      "zh": "射线检测常需两侧可达，能发现气孔、夹杂、裂纹与空洞。超声适合单侧可达厚件，对细小线状或面状缺陷有优势。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 15,
      "key": "02-015",
      "title": "砌体",
      "zh": "砂浆可用贯入法。扁顶法评估模量、抗压性能，水平灰缝原位抗剪试验为墙体强度评估提供依据。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 16,
      "key": "02-016",
      "title": "电阻率",
      "zh": "四点法可查树木腐朽与空洞，层析成像给出空间分布。离子和含水率影响显著，温度也有影响。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 17,
      "key": "02-017",
      "title": "波动与成像",
      "zh": "沿树周敲击测声脉冲传播速度。CT 综合多角度 X 线得到断面，MRI 可无创获取三维内部图像。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 18,
      "key": "02-018",
      "title": "阻力微钻",
      "zh": "沿钻进路径记录阻力变化，辅助识别腐朽、空洞、裂缝及年轮，属于局部微损检测。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 19,
      "key": "02-019",
      "title": "基桩",
      "zh": "水平加载可用一根桩与其他桩相互顶推，桩身回波测试便于快速普查大量深基础。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 20,
      "key": "02-020",
      "title": "目标可靠指标 β",
      "zh": "取决于目标使用期、失效后果和社会经济因素。课件举例 β 为3.7、3.2时年失效概率分别为2.0×10⁻⁶、1.37×10⁻⁵，需注明基准期。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 21,
      "key": "02-021",
      "title": "指标选取",
      "zh": "课件列国内2.7、3.2、3.7、4.2。ISO 表按正常使用可逆性、疲劳可检性及极限后果区分，后者10年基准期对应2.3至4.3。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 22,
      "key": "02-022",
      "title": "作用调整",
      "zh": "最大活荷载分布随使用期改变。泊松假定下地震烈度超越概率 P=1−exp(−λT)，固定概率时联立年发生率、使用期和重现期求烈度。",
      "en": [],
      "extra": "Under the Poisson model, the probability of exceedance increases with the target service period at a fixed annual rate.",
      "img": ""
    },
    {
      "i": 2,
      "j": 23,
      "key": "02-023",
      "title": "使用期对照表",
      "zh": "表2为设防烈度，表3为水平地震影响系数最大值。例如8度基准行从20年7.36变为50年8.00，频遇系数从0.109变为0.160。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 24,
      "key": "02-024",
      "title": "既有构件抗力",
      "zh": "该模型假定实测材料与几何的不确定性可忽略，重点考虑计算模式误差 Ω。木材顺纹剪切的均值系数0.97、变异系数0.08。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 25,
      "key": "02-025",
      "title": "验证荷载",
      "zh": "已承受试验荷载可截去抗力分布低端。已知服役史也可用于更新抗力分布，需留意后续劣化。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 26,
      "key": "02-026",
      "title": "时变抗力",
      "zh": "环境作用使 R(t) 成为随机过程。课件指出尚难用一个合适的统一模型描述。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 27,
      "key": "02-027",
      "title": "分项系数校准",
      "zh": "给定使用期、目标 β、荷载效应统计量与抗力变异系数，在极限状态 R*−S*=0 上用设计点法确定目标抗力，最小化误差。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 28,
      "key": "02-028",
      "title": "最小二乘法",
      "zh": "先由统计参数得目标值，再在给定恒、活载系数下求抗力系数。表列木构轴压和弯曲随年限的取值及取均值1.139后的 β。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 29,
      "key": "02-029",
      "title": "同向作用",
      "zh": "比较恒载与活载系数组合的相对误差，本算例最小误差组合为1.0和1.3。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 30,
      "key": "02-030",
      "title": "反向作用",
      "zh": "恒载抵消部分活载，照搬同向系数可能高估可靠性。本分析建议0.6和1.3。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 31,
      "key": "02-031",
      "title": "构件安全分级",
      "zh": "aᵤ 达标，bᵤ 略低但可不处置，cᵤ 应处置，dᵤ 危险需立即处置。原页 bᵤ、cᵤ 不等式重复，分界对照下页表6。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 32,
      "key": "02-032",
      "title": "分界系数",
      "zh": "可靠度分析给出 a、b。表6未调整分界由高到低为1.00、0.96、0.92，括号内协调值为1.00、0.95、0.90。答题说明所用版本。",
      "en": [],
      "extra": "Using the unadjusted cutoffs in Table 6, the four intervals are r ≥ 1.00, 0.96 ≤ r \u003c 1.00, 0.92 ≤ r \u003c 0.96 and r \u003c 0.92, where r denotes the ratio shown in the table.",
      "img": ""
    },
    {
      "i": 2,
      "j": 33,
      "key": "02-033",
      "title": "层次分析法 AHP",
      "zh": "将多准则判断分层，两两比较因素对目标的相对影响形成判断矩阵，再把局部权重换算成系统权重。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 34,
      "key": "02-034",
      "title": "确定权重",
      "zh": "按构件位置及荷载分布、楼层位置建矩阵，用1、3、5、7、9表示影响从相同到极强。最大特征值对应向量归一化后给出权重。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 35,
      "key": "02-035",
      "title": "一致性",
      "zh": "按本页统计量和临界值检验。若不通过，调整偏差最大的判断及其倒数项，迭代复核。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 36,
      "key": "02-036",
      "title": "系统评级",
      "zh": "各层局部权重与楼层权重相乘，再按构件等级求和得到 Γ。表中最差安全等级构件权重和超过0.05时为 DU，使用性另评。",
      "en": [],
      "extra": "The system rating depends on the total weight assigned to each member grade. The order of the checks in the table matters.",
      "img": ""
    },
    {
      "i": 2,
      "j": 37,
      "key": "02-037",
      "title": "腐朽",
      "zh": "真菌分解潮湿木材。课件强调纤维饱和点以上的高湿条件和约5–6的 pH，图示柱根和桁架下弦。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 38,
      "key": "02-038",
      "title": "虫害",
      "zh": "适宜环境下白蚁、甲虫等蛀食木材，检查门窗、柱和楼面梁。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 39,
      "key": "02-039",
      "title": "劈裂与干缩裂缝",
      "zh": "环境变化或应力使木纹分离，常见梁柱纵向裂缝。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 40,
      "key": "02-040",
      "title": "鉴定内容",
      "zh": "整体性、连接功能、损伤、挠度与倾斜，以及抗力能否满足荷载效应。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 41,
      "key": "02-041",
      "title": "保护原则",
      "zh": "保持文物原状，便于将来拆除或改进，新旧可识别，尽量少干预并保持原传力路径和应力分布。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 42,
      "key": "02-042",
      "title": "腐木置换",
      "zh": "剔换腐朽部分，用胶或金属件连接新旧木料。虫蛀需先治理虫害。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 43,
      "key": "02-043",
      "title": "小裂缝填补",
      "zh": "课件示例为宽度小于30 mm的裂缝，可用树脂砂浆或注胶。该填补不计力学性能提高。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 44,
      "key": "02-044",
      "title": "纤维增强复合材料 FRP",
      "zh": "强度高、黏结好。筋和板较适合新构件，纤维布包裹以约束提高强度。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 45,
      "key": "02-045",
      "title": "长螺纹自攻螺钉 STS",
      "zh": "通过螺纹咬合木材，所示做法无需预钻、外观影响小且安装快。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 46,
      "key": "02-046",
      "title": "螺钉细部",
      "zh": "结合图示看螺纹如何沿钉身把力传给木材。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 47,
      "key": "02-047",
      "title": "两种作用",
      "zh": "被动加固限制裂缝扩展，主动加固让螺钉分担木材荷载。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 48,
      "key": "02-048",
      "title": "植入胶合杆",
      "zh": "多用于新构件，可形成新的传力路径，但需注意与木材的相容性不足。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 49,
      "key": "02-049",
      "title": "后张法",
      "zh": "用于梁、框架和节点，增强整体性与自复位能力。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 50,
      "key": "02-050",
      "title": "纳米涂层",
      "zh": "防水、抗紫外线、抗生物侵蚀及提升耐火性能。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 51,
      "key": "02-051",
      "title": "纳米浸渍",
      "zh": "颗粒进入木材内部，图示需关注颗粒团聚。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 52,
      "key": "02-052",
      "title": "开裂木柱包裹",
      "zh": "屈曲案例报告 FRP 恢复了20%的承载力，不宜推广为固定比例。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 53,
      "key": "02-053",
      "title": "足尺柱试验",
      "zh": "花旗松柱200×200×1800 mm，螺钉长200 mm。比较完好、开裂、螺钉加固与 FRP 包裹组。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 54,
      "key": "02-054",
      "title": "柱破坏对比",
      "zh": "另见填缝组。该试验中 STS 可恢复全部承载力。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 55,
      "key": "02-055",
      "title": "开裂梁抗剪",
      "zh": "液压作动器经分配梁加载，课件报告该组螺钉可恢复原承载力。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 56,
      "key": "02-056",
      "title": "布钉方式",
      "zh": "比较三种间距、方向及组合，查看锯缝与45°斜钉的关系。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 57,
      "key": "02-057",
      "title": "梁加固效果",
      "zh": "用破坏照片和以 L1 组平均值归一化的柱状图，对比未加固、不同布钉及组合方案。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 58,
      "key": "02-058",
      "title": "受损框架",
      "zh": "加固前先辨认梁柱框架的已有损伤。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 59,
      "key": "02-059",
      "title": "框架恢复率",
      "zh": "螺钉加固后，空框架、带窗填充、全填充分别恢复至各自损伤前的50%、86%、125%。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 60,
      "key": "02-060",
      "title": "木支撑加固",
      "zh": "砌体填充木框架试件细部。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 61,
      "key": "02-061",
      "title": "试件对比",
      "zh": "F1 空框、F2/F1R 填墙，F3–F5 对比整跨交叉撑、折线撑和分层交叉撑。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 62,
      "key": "02-062",
      "title": "典型损伤",
      "zh": "对照节点与墙体照片和裂缝图，比较无撑墙与不同支撑布置。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 63,
      "key": "02-063",
      "title": "F5 与 F6",
      "zh": "观察分层交叉撑附近损伤以及另一墙体下部破损分布。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 64,
      "key": "02-064",
      "title": "滞回比较",
      "zh": "各框架主循环和后续循环的水平荷载–位移曲线，先核对纵轴量程再比较承载力与耗能。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 65,
      "key": "02-065",
      "title": "支撑受力",
      "zh": "在40和100 mm 位移幅值下比较支撑轴力与侧移的关系，注意受拉和受压差异。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 2,
      "j": 66,
      "key": "02-066",
      "title": "结束页",
      "zh": "同济大学结构工程系宋晓滨教授。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 3,
      "j": 1,
      "key": "03-001",
      "title": "课程脉络",
      "zh": "砌体修复加固包括概论、材料性能、技术和研究。建筑留存社会的文化、艺术、经济和技术信息。吉萨金字塔示干砌，雅典帕特农神庙示围柱式。工作顺序为调查、评估、设计、实施。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 3,
      "j": 2,
      "key": "03-002",
      "title": "世界与中国实例",
      "zh": "罗马斗兽场用连续拱，万神殿穹顶直径与高度均约43.3 m，巴黎圣母院用飞扶壁。长城用土墙或砖墙防御，西安大雁塔藏经，北京卢沟桥为多跨连拱桥。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 3,
      "j": 3,
      "key": "03-003",
      "title": "历史价值与风险",
      "zh": "广东开平碉楼具防御功能，南京无梁殿采用筒拱。对照各地传统民宅、上海协和礼拜堂及英国领事馆修缮前后、校园建筑，继而观察震损。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 3,
      "j": 4,
      "key": "03-004",
      "title": "灾害与劣化",
      "zh": "洪水和风害之外，潮气可伴随室内渗斑、霉菌、表面剥落、涂层起泡、砂浆粉化与盐析泛白。例为原英国领事馆和北京东路91–93号。efflorescence 宜具体译为泛盐。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 3,
      "j": 5,
      "key": "03-005",
      "title": "为什么修与加固",
      "zh": "大雁塔可见潮湿与渗斑。开裂可能来自收缩、温度变形、基础沉降或受力。可靠性涉及正常使用与抗力，目标包括安全、耐久延寿和性能提升。业主提出需求，检测方调查评估，设计院拟方案，施工方实施。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 3,
      "j": 6,
      "key": "03-006",
      "title": "参考资料",
      "zh": "砌体结构、历史砌体静力学、砌体性能与设计专著，以及课件所列 GB 50003 和 GB 50574。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 4,
      "j": 1,
      "key": "04-001",
      "title": "无筋砌体 URM",
      "zh": "以上海建筑为背景，检测→确定性能→分析→修复。砖和砂浆共同构成砌体，须了解组砌方式。分实验室试验、历史材料特点、现场方法与报告题。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 4,
      "j": 2,
      "key": "04-002",
      "title": "材料与构件试验",
      "zh": "识别不同砖墙、砖柱组砌法。砖测抗压和抗弯，砂浆看抗压、和易性和保水性。构件试验有受压、受剪、弯曲、拟静力和振动台。纵向地震下纵墙易面内剪切破坏，横墙易面外受弯。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 4,
      "j": 3,
      "key": "04-003",
      "title": "边界改变破坏",
      "zh": "顶部约束、墙间接头、楼板支承方向影响破坏。墙板界面开裂和楼板滑移可能导致倒塌。三种模型图示1.5g、1.6g、超过1.8g。区分面内抗剪与面外抗弯，以及垂直或平行灰缝的弯拉强度。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 4,
      "j": 4,
      "key": "04-004",
      "title": "确定强度",
      "zh": "拟静力试验比较不同压力条件。可由砖、砂浆强度按规范推算砌体强度，或原位实测。轴压装置用千斤顶、钢杆和手泵，扁顶试验配合位移计。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 4,
      "j": 5,
      "key": "04-005",
      "title": "现场分项测试",
      "zh": "原位单剪、双剪测抗剪。回弹法靠冲击回弹测砖或砂浆，贯入法由钢针贯入深度推断砂浆强度。历史材料包括烧结青砖、红砖和石材。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 4,
      "j": 6,
      "key": "04-006",
      "title": "传统材料与适用性",
      "zh": "水泥、混合、干混砂浆及传统灰浆配方不同，后者可含黏土、石灰、草、糖、糯米或贝壳。空斗墙和灰泥不能直接套现代标定。Andrews & George 楼内青砖、外红砖，回弹均值8.35和12.72 MPa。页上写高40%，与所列均值直接相除不吻合。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 4,
      "j": 7,
      "key": "04-007",
      "title": "交叉验证",
      "zh": "青、红砖实验室抗压6.1、9.1 MPa，回弹高约37%–40%，需校准。青砖墙原位0.95 MPa，青、红砖短柱0.986、1.081 MPa，开裂荷载约极限的30%–40%。红砖柱模量较高、变形能力低。原位与室内轴压曲线接近。砂浆贯入推值1.1、4.3 MPa，关注灰缝宽度与含水率。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 4,
      "j": 8,
      "key": "04-008",
      "title": "抗剪与报告题1",
      "zh": "青、红砖墙直接抗剪均值0.009、0.025 MPa。青砖方墙对角受压平均承载16.5 kN，呈阶梯裂缝。本页换算 fᵥ≈0.704P/A，结果较接近由砌体抗压与砖强度推算的值。空斗墙贯入选水平缝、回弹选平砖。原题问楼板与砌体墙间垂直灰缝方向的弯拉强度如何原位测定。",
      "en": [],
      "extra": "A stepped crack followed the mortar joints during the diagonal compression test.",
      "img": ""
    },
    {
      "i": 4,
      "j": 9,
      "key": "04-009",
      "title": "抗弯试验思路",
      "zh": "图示课件所称欧洲规范扳手法、自平衡侧向加载法、室内装置及现场扳手试验。观察力臂、反力和破坏截面。末页列试验标准及历史砖砌体研究。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 1,
      "key": "05-001",
      "title": "修复与清洗",
      "zh": "先辨认基材、污垢和斑渍，再定选择标准，比较水洗、化学与磨蚀方法，选区试验并评价。水洗可雾化或加压，课件列压力0.7–20 MPa和流量3.8 L/min。化学剂有洗涤剂、有机溶剂、酸碱。所列范围不是历史墙面通用参数。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 2,
      "key": "05-002",
      "title": "脱盐、防潮与裂缝",
      "zh": "湿磨、干磨、砂磨、机械刷洗均可能损伤表面。纤维素和黏土敷贴可吸走水及可溶盐。防潮图示角钢和有机硅溶液。对已停止发展的裂缝，课件列宽度大于5 mm的情形及填补、灌浆、外贴网、置换。填补例为开 U 槽、填环氧砂浆、涂面。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 3,
      "key": "05-003",
      "title": "四种处理",
      "zh": "灌浆例为清理、布嘴（间距200–450 mm）、封缝、灌浆（0.2–0.3 MPa）。分散裂缝可清理后贴钢网或玻纤网再抹面。置换需拆除、清理、补砌并按图设筋。不安全构件可用现浇或喷射钢筋混凝土增大截面。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 4,
      "key": "05-004",
      "title": "增大截面",
      "zh": "抗压计算考虑折减和后加层受力滞后，偏压时看组合截面。所示钢筋混凝土层要求厚度大于60 mm、强度等级高于 C20，并重视连接。新开门窗洞可用型钢框补强，验算轴弯与抗剪。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 5,
      "key": "05-005",
      "title": "型钢与抗震",
      "zh": "图列角钢大于60×60×6 mm、缀板间距小于500 mm以及锚固连接要求。另有外预应力撑杆、扶壁柱。无筋砌体的面内剪切、面外弯曲、连接不良分别对应抗剪、抗弯、构造整体性加固。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 6,
      "key": "05-006",
      "title": "抗剪面层",
      "zh": "钢筋混凝土层由水平筋、竖筋和连接筋协同。也可用钢筋网水泥砂浆、钢丝网聚合物砂浆、纤维网或掺纤维砂浆。课件给出砂浆等级条件、手抹与喷抹及抗压抗剪公式，另示钢丝绳网与聚合物改性水泥砂浆组合。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 7,
      "key": "05-007",
      "title": "预应力与 FRP",
      "zh": "钢丝绳网和砂浆面层分别贡献抗力，要检查锚固。另有预应力及芳纶、玻璃、碳纤维复材。注意材料耐碱耐湿差异。用斜压杆理解面内受力，考虑 CFRP 对抗剪的贡献。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 8,
      "key": "05-008",
      "title": "黏结控制",
      "zh": "观察 FRP 剥离，比较现场与室内黏结试验及端部锚固。NSM 指近表面嵌贴，将条带嵌入浅槽，研究其在往复面内剪切下的表现。下接纤维网抗弯。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 9,
      "key": "05-009",
      "title": "面外抗弯",
      "zh": "碳纤维板、碳纤维网、玻纤网和玄武岩纤维网均有示例。辨认砌体破坏、纤维拉拔与界面脱黏。还可见 ECC、BFRP 网格砂浆、钢框和钢筋混凝土层。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 10,
      "key": "05-010",
      "title": "构造加固",
      "zh": "增设构造柱、圈梁、拉杆。对照无筋砌体倒塌试验、加固墙振动台及面内侧向加载试验。构造柱和圈梁可改善抗震表现。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 11,
      "key": "05-011",
      "title": "试验与构造",
      "zh": "比较加固前后试件、开裂时输入水平和扶壁柱位置细部。圈梁配合扶壁柱可提高整体性和抗震性能，图中倍数只针对相应试件。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 12,
      "key": "05-012",
      "title": "圈梁与拉杆",
      "zh": "比较圈梁配筋及内外侧布置，辨认花篮螺栓调节的拉杆。空斗墙震害与强度低、整体性差有关，后续研究包括快速加固、填充墙、绑扎带与碳纤维。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 13,
      "key": "05-013",
      "title": "空斗墙低周试验",
      "zh": "1/2 两层模型及25片墙研究显示早期灰缝开裂、脆性阶梯裂缝。高宽比增大，承载力降、极限位移升，剪切转向弯曲。洞口增高，抗剪和耗能降低，整墙剪切可转为墙肢受弯。X 形 CFRP 有效，双侧竖贴尚待研究，含平砖者优于全斗砌。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 14,
      "key": "05-014",
      "title": "低强空斗墙 CFRP 试验",
      "zh": "对照交叉粘贴、试件制作、加载装置、墙面测点布置和曲线，观察局部破坏与测量位置的对应关系。",
      "en": [],
      "extra": "The images relate the layout of the carbon fibre strips to the measured response.",
      "img": ""
    },
    {
      "i": 5,
      "j": 15,
      "key": "05-015",
      "title": "不同面层的试验结果",
      "zh": "HPFL 单面、双面加固承载力分别提高41.7%、50%，开裂荷载也提高。竖向加载下加固侧应变较大。另一钢板网案例提高77.6%。下接震裂砌体快速加固。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 16,
      "key": "05-016",
      "title": "快速加固试验",
      "zh": "对照施工、裂缝分布与层间响应。所提方法改善承载、变形能力、整体性、开裂模式与耗能。另引出铆接、铰接钢框架中砌体的作用。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 5,
      "j": 17,
      "key": "05-017",
      "title": "钢框架与报告题2",
      "zh": "模型考虑填墙、CFRP 与外围构件的组合效应，砌体柱和填充墙配合适当 CFRP 能改善铰接钢框架抗震性能。原题问怎样改善纵横墙连接、怎样改善楼板与支承墙连接。提示到西南一楼现场调查。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 6,
      "j": 1,
      "key": "06-001",
      "title": "砌体结构抗震加固调查",
      "zh": "校园砌体建筑抗震加固现场调查。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 6,
      "j": 2,
      "key": "06-002",
      "title": "加宽条形基础",
      "zh": "加宽条形基础，关注基础与原墙的受力连接。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 6,
      "j": 3,
      "key": "06-003",
      "title": "洞口角钢",
      "zh": "新开门窗洞口用角钢补强，沿洞口边缘追踪传力。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 6,
      "j": 4,
      "key": "06-004",
      "title": "纵筋应变测点",
      "zh": "构造柱纵筋应变监测，记录频率、温度和应力基线。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 6,
      "j": 5,
      "key": "06-005",
      "title": "钢拉索",
      "zh": "木楼盖增设钢拉索，复习楼盖整体性及横向传力。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 6,
      "j": 6,
      "key": "06-006",
      "title": "叠合楼板",
      "zh": "局部木楼盖更换为混凝土叠合楼板，讨论质量、刚度和墙体支承条件。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 6,
      "j": 7,
      "key": "06-007",
      "title": "防倒塌",
      "zh": "角钢包护独立砌体墙，关注侧向约束和锚固。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 6,
      "j": 8,
      "key": "06-008",
      "title": "钢筋网砂浆面层",
      "zh": "钢筋网水泥砂浆面层对墙体补强，复查面层与基底连接。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 6,
      "j": 9,
      "key": "06-009",
      "title": "外加构造柱",
      "zh": "转角加设钢板网砂浆构造柱，改善墙体连接。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 6,
      "j": 10,
      "key": "06-010",
      "title": "结束页",
      "zh": "现场调查结束。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 1,
      "key": "07-001",
      "title": "钢筋混凝土结构修复",
      "zh": "Tao Chen 的课程路线为材料、历史体系、病害诊断、修复策略、FRP 加固及研究证据。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 2,
      "key": "07-002",
      "title": "应用与历史",
      "zh": "住宅、厂房、高塔和大跨空间。理解建造历史是修复的起点。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 3,
      "key": "07-003",
      "title": "交通与水工",
      "zh": "桥面、梁、拱、墩、基础、挡墙、路面、轨枕，以及大坝、水电站、码头、海上平台、水池和管道。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 4,
      "key": "07-004",
      "title": "地下与特种工程",
      "zh": "隧道、地铁、沉井、桩基、防护结构、塔、筒仓、烟囱、机场道面及特殊围护设施。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 5,
      "key": "07-005",
      "title": "复合材料",
      "zh": "骨料、胶凝材料和水组成混凝土，配合比与施工质量共同影响强度和耐久性。二者需分别判断。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 6,
      "key": "07-006",
      "title": "受压、受拉和开裂",
      "zh": "混凝土抗压强、抗拉弱。素混凝土适合受压为主的形体，受弯拉区易脆裂。钢筋承担拉力，延性取决于构造和破坏模式。浇筑便于塑形，造价随条件变化。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 7,
      "key": "07-007",
      "title": "钢筋与黏结",
      "zh": "由光圆钢筋发展到变形、带肋钢筋。评估时查黏结、锚固与钢材性能，提出修复要求前先识别原材料。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 8,
      "key": "07-008",
      "title": "早期材料",
      "zh": "古罗马大规模使用火山灰材料，万神殿半球穹顶跨度约43 m。大地湾新石器遗址主室约130 m²的地面材料类似混凝土。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 9,
      "key": "07-009",
      "title": "水硬石灰到硅酸盐水泥",
      "zh": "1796年 Parker 取得罗马水泥专利，1824年 Aspdin 取得波特兰水泥专利，高温熟料促进现代水泥发展。早期石灰混凝土用于基础，上部可用预制块和砂浆。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 10,
      "key": "07-010",
      "title": "防火楼面",
      "zh": "芦苇基层上的石灰灰料、铸铁搁栅的 Fox & Barrett 楼面及 Fawcett 楼面图。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 11,
      "key": "07-011",
      "title": "受压形体",
      "zh": "大体积素混凝土依赖几何与受压，留存至今无法单独证明当前性能。拱、筒拱、穹顶和壳发挥形体优势，逐例核查配筋和构造。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 12,
      "key": "07-012",
      "title": "钢筋混凝土兴起",
      "zh": "1854年 Wilkinson 申请配筋楼屋盖专利，Lambot、Monier 开发早期制品，1890年代 Hennebique 体系推动普及。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 13,
      "key": "07-013",
      "title": "体系与图纸",
      "zh": "20世纪前后出现多种专利体系。约1900年的形象图、约1910年的规范化详图与1990年代 CAD 简图表达方式不同。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 14,
      "key": "07-014",
      "title": "体系概览",
      "zh": "框架、无梁楼盖、墙、预制件、基础与预应力混凝土。下图展示英国早期钢筋混凝土遗存。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 15,
      "key": "07-015",
      "title": "传力与冲切",
      "zh": "板传梁，再到柱或墙及基础。老钢筋外形及锚固须核实。无梁楼盖可降低层高，板柱节点要检查冲切，图示蘑菇形柱帽。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 16,
      "key": "07-016",
      "title": "墙承重体系",
      "zh": "横墙和箱形框架中，承重墙还承担防火和隔声分隔功能。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 17,
      "key": "07-017",
      "title": "框架与预制",
      "zh": "利物浦皇家利物大厦、伦敦邮政分拣楼为早期框架。1905年利物浦 Eldon 街公寓示大型预制墙板运输、吊装、楼板安装与竣工。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 18,
      "key": "07-018",
      "title": "基础与挡墙",
      "zh": "约1907年的柱基及 Hennebique、Mouchel 空心桩、Considère 桩。挡墙实例位于巴黎及伦敦邮政扩建项目。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 19,
      "key": "07-019",
      "title": "蓄水结构与预应力",
      "zh": "Whitby 水塔和胡佛坝。预应力筋引入预压以抵消使用荷载产生的拉应力，先张、后张的施工顺序不同。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 20,
      "key": "07-020",
      "title": "预应力应用",
      "zh": "Stahlton 楼板单元、Colodense 工厂预应力板及 Laingspan 预应力桁架。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 21,
      "key": "07-021",
      "title": "预应力梁与耐久性",
      "zh": "由梁实例转入保护层、碳化、氯离子和锈蚀。练习从外观倒推机理。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 22,
      "key": "07-022",
      "title": "保护层与钝化",
      "zh": "保护层有助耐久、黏结和耐火。高碱性通常使钢筋钝化，碳化或氯盐能破坏保护，水与氧维持腐蚀。酚酞指示与碳化相关的 pH 变化。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 23,
      "key": "07-023",
      "title": "耐久性因素",
      "zh": "材料看配比、渗透性和养护，构造看保护层、裂缝与钢筋拥挤，环境看碳化、氯盐、水和温度。调查、诊断、干预、监测全程留档并保存有价值的原物。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 24,
      "key": "07-024",
      "title": "干预前四问",
      "zh": "何处有价值、如何建成？荷载、用途或环境有何变化？哪里损坏、为何且是否发展？多大干预才合适？先查图纸和维修记录，绘病害图，针对性无损检测，再局部揭露取样校准。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 25,
      "key": "07-025",
      "title": "荷载和室内试验",
      "zh": "荷载试验先明确工程问题、分级、仪器和停止标准，结合分析与现状解释。实验室可测强度、刚度、密度、碳化、氯盐、胶凝成分、岩相和气孔。样本要有代表性并记录不确定性。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 26,
      "key": "07-026",
      "title": "位移与裂缝",
      "zh": "建立基线，区分季节变化和持续损伤，设与行动挂钩的阈值。固定测点，记录时间、温湿度和荷载，复核趋势、拍照、备份。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 27,
      "key": "07-027",
      "title": "倾斜沉降及远程监测",
      "zh": "用垂准仪、吊锤、经纬仪和水准点判断变化。传感、传输、质检后结合环境和荷载解读，告警需现场核实与专业判断。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 28,
      "key": "07-028",
      "title": "按病因修复",
      "zh": "诊断损伤和结构影响→选相容方案并试做→处理基面和控制施工→检查、记录与维护。流程图区分结构性、可能发展为结构性和表观裂缝。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 29,
      "key": "07-029",
      "title": "修复方法",
      "zh": "局部修补置换、封缝、磨削、缝合、环氧注射、压力灌浆、增设钢筋和后张法。图示垂直裂缝面钻孔补筋或用体外预应力压紧裂缝。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 30,
      "key": "07-030",
      "title": "置换和止裂",
      "zh": "清除不坚实混凝土后支模置换，船闸墙示预制永久模板。另示半圆管止裂及钻孔填塞。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 31,
      "key": "07-031",
      "title": "封缝与控锈",
      "zh": "开槽密封。按诊断选择局部修补与钢筋处理或更换、适合水分迁移的表面保护、再碱化、除氯或阴极保护。图示牺牲阳极保护邻近钢筋。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 32,
      "key": "07-032",
      "title": "FRP 与外贴法",
      "zh": "比强度高、耐腐蚀、薄且布置灵活。受黏结、锚固、火和环境制约。传统方案有粘钢或混凝土叠加层，EBR 将 CFRP 板或布粘于表面。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 33,
      "key": "07-033",
      "title": "外贴与嵌贴",
      "zh": "图示 EBR 抗剪、NSM 抗弯。NSM 抗剪可采用竖向或倾斜薄板。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 34,
      "key": "07-034",
      "title": "锚固与机械固定",
      "zh": "改善力的传递。柱抗弯加固可在保护层开槽嵌入薄板。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 35,
      "key": "07-035",
      "title": "桩柱套筒",
      "zh": "桩修复采用外壳与内部填料共同工作。柱套需看内、外接缝细部。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 36,
      "key": "07-036",
      "title": "梁柱节点",
      "zh": "受力传递和锚固是重点。研究部分比较低强混凝土 FRP 加固的短期承载和长期表现。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 37,
      "key": "07-037",
      "title": "低强梁研究",
      "zh": "历史梁混凝土立方体强度低于15 MPa。除承载增量，还要查破坏模式、基底完整性和锚固。图示单剪黏结试件与仪器。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 38,
      "key": "07-038",
      "title": "试件与加载",
      "zh": "黏结试验对比剥离位置和应力分布。梁用10.1 MPa 混凝土，两点加载，比较有无 U 形条带、不同 CFRP 面积与配筋。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 39,
      "key": "07-039",
      "title": "破坏模式",
      "zh": "B11 混凝土剥落，B12 碳纤维部分断裂，B21 保护层分离，B22 混凝土压碎。下图比较无附加锚固与 U 形条带的传力。",
      "en": [],
      "extra": "The observed failures included peeling, partial CFRP rupture, separation of the concrete cover and crushing.",
      "img": ""
    },
    {
      "i": 7,
      "j": 40,
      "key": "07-040",
      "title": "长期效应与决策",
      "zh": "持续荷载下挠度和钢筋应力可能控制设计。明确价值与构造→诊断并确定性能需求→比较、试验和实施→记录、监测、维护。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 41,
      "key": "07-041",
      "title": "FRP 核对单",
      "zh": "核实基底和现有承载力，检查黏结、剥离和锚固，评估正常使用及加固后破坏模式，考虑火、温湿度和检测。历史决定不确定性，修复要治因，加固要能传力，保护要持续维护。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 42,
      "key": "07-042",
      "title": "参考资料",
      "zh": "历史混凝土专著、桥梁与混凝土修复手册、Li 等两篇试验论文、Getty 保护原则、ACI 440、美国垦务局与公路管理部门资料、桥梁现场加载研究。书目和 DOI 见原页。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 7,
      "j": 43,
      "key": "07-043",
      "title": "结束页",
      "zh": "Tao Chen，同济大学。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 1,
      "key": "08-001",
      "title": "历史铁与钢结构",
      "zh": "Tao Chen。材料与制造→劣化调查→修复保护→涂层与 Corona 人行桥。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 2,
      "key": "08-002",
      "title": "修复中的钢",
      "zh": "比强度高、适合大跨，可预制分阶段施工。性能取决于细部和防护。高层建筑关注框架作用、稳定和侧移。先查哪个细部，为什么？",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 3,
      "key": "08-003",
      "title": "桥与厂房",
      "zh": "桥梁承受反复交通荷载，厂房需大净跨并承受吊车及设备荷载。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 4,
      "key": "08-004",
      "title": "交通与体育建筑",
      "zh": "停车和交通建筑重视通行与重复开间，体育建筑需大面积无柱空间和稳定屋盖。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 5,
      "key": "08-005",
      "title": "公共与商业建筑",
      "zh": "医院学校需要灵活布局和增设设备洞口，商业休闲建筑要考虑大跨和使用人数变化。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 6,
      "key": "08-006",
      "title": "保护中的钢构",
      "zh": "在老建筑内增设支承以保留历史原物。保留立面需临时约束或独立支撑架。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 7,
      "key": "08-007",
      "title": "施工阶段",
      "zh": "荷载分步转移，保持支撑连续。室内局部修复还受原有构件和施工空间限制。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 8,
      "key": "08-008",
      "title": "原料与制造",
      "zh": "比较铸铁、熟铁和早期结构钢的制造痕迹。铁多以化合物存在，冶炼前需处理矿石。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 9,
      "key": "08-009",
      "title": "高炉与工艺",
      "zh": "一氧化碳参与还原铁氧化物。钢是铁基合金，铸造指在模内凝固，锻造靠塑性加工成形。材料名称与成形工艺应分开判断。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 10,
      "key": "08-010",
      "title": "含碳量示意",
      "zh": "原课件粗分熟铁0–0.2%、钢0.2–2.1%、铸铁或生铁2.3–4.3%。熟铁延性好，钢强且可锻，铸铁较脆、熔点较低。这是历史教学示意，不能作为精确鉴材标准。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 11,
      "key": "08-011",
      "title": "历史遗存",
      "zh": "铸铁多用于受压和复杂造型，熟铁常作拉杆及组合构件，后期框架渐用钢。混用常见。1779年塞文河铁桥为铸铁拱桥。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 12,
      "key": "08-012",
      "title": "工业楼面",
      "zh": "铸铁柱与铁梁减少明露木材。受压柱适合铸铁，常见中空或十字截面。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 13,
      "key": "08-013",
      "title": "柱脚与识别",
      "zh": "底板分散支承压力，楼层节点传递集中力。厚翼缘、整体铸成的端部、模制装饰均是鉴别线索。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 14,
      "key": "08-014",
      "title": "铸铁梁",
      "zh": "受拉延性有限，可见非对称截面。鱼腹梁沿跨度改变梁高以适应弯矩需求。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 15,
      "key": "08-015",
      "title": "铸铁构架",
      "zh": "重复开间中楼面提供约束。其他用途包括拱、受压构件、重复装饰和专用部件，需针对具体铸件评估。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 16,
      "key": "08-016",
      "title": "节点与轧制熟铁",
      "zh": "铸铁常靠承压和螺栓连接，局部拉力可触发断裂，还需留意热与约束。熟铁棒材和简单型材可拼成更大构件。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 17,
      "key": "08-017",
      "title": "组合熟铁构件",
      "zh": "铆钉在板件和型材间传力。短跨可用轧制型材，大荷载可用拼合梁。连接影响分担，层状缺陷增加维修难度。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 18,
      "key": "08-018",
      "title": "混合框架与桁架",
      "zh": "铸铁柱、熟铁梁和砌体楼面可并存，跨过节点材料可能改变。整体稳定取决于完整构造。屋架区分拉压杆并检查节点。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 19,
      "key": "08-019",
      "title": "熟铁拉杆及炼钢",
      "zh": "拉杆发挥抗拉延性，以铆钉、螺栓组装，花篮螺栓可调，隐蔽端要查。贝塞麦法扩大了钢产量。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 20,
      "key": "08-020",
      "title": "钢材过渡",
      "zh": "1890年福斯桥采用大型铆接钢构件。产钢量增加后熟铁逐渐减少，材料并非某年突然切换。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 21,
      "key": "08-021",
      "title": "性能与识别",
      "zh": "结合强度、延性、历史设计假定、外观和针对性试验。屈服变形能力关系破坏性质，铸铁受拉延性有限。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 22,
      "key": "08-022",
      "title": "材料比较",
      "zh": "结合内部组织看拉压差异。历史容许应力表仅作历史资料，1长吨力/平方英寸约15.44 MPa。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 23,
      "key": "08-023",
      "title": "评估假定与形状",
      "zh": "核实材料、取样代表性、缺陷、剩余截面、屈曲和连接。模制外形、整体端头、合模线提示铸造，轧材截面一致。多项线索应吻合。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 24,
      "key": "08-024",
      "title": "表面与连接",
      "zh": "粗糙面可能来自铸造，锤痕提示锻打，涂层会遮蔽证据。铸件常栓接，锻焊提示熟铁，熟铁和钢都可铆接，后修可改变连接。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 25,
      "key": "08-025",
      "title": "年代及验证",
      "zh": "年代只缩小范围，地区差异与更换造成混用。用代表性样品做成分与金相分析，性能控制时追加力学试验。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 26,
      "key": "08-026",
      "title": "成形与连接",
      "zh": "铸造复制、锻轧、铆焊需考虑修复相容性。复制铸件用模样确定铸型，设浇道和冒口。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 27,
      "key": "08-027",
      "title": "熟铁锻造",
      "zh": "热加工改变形状，传统工序包括拔长、镦粗、弯曲、冲孔。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 28,
      "key": "08-028",
      "title": "熟铁修复与钢连接",
      "zh": "保留完好材料，选相容截面及节点，预留安装检查空间。铆、栓、焊的刚度影响传力，早期钢焊接性需验证，施工顺序须保持稳定。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 29,
      "key": "08-029",
      "title": "上海外白渡桥",
      "zh": "历史钢桁架桥，1907年建、1908年通车。2008年大修涉及运输和车间作业可达性，对照原构件与修复处。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 30,
      "key": "08-030",
      "title": "更换铆钉",
      "zh": "按状态决定是否干预，先确认传力、安排替换顺序并记录。下接电化学腐蚀、潮湿、缝隙、异种金属和结构影响。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 31,
      "key": "08-031",
      "title": "腐蚀电池",
      "zh": "铁在阳极溶解，阴极反应构成回路。异种金属电接触且有电解质连通时可能发生电偶腐蚀。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 32,
      "key": "08-032",
      "title": "牺牲与屏障保护",
      "zh": "活泼金属供电流，需电连续。屏障膜阻隔环境，锌可牺牲保护。涂层损伤会改变局部效果，还需相容与维护。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 33,
      "key": "08-033",
      "title": "历史铁件腐蚀",
      "zh": "内部组织有影响，暴露条件常决定分布。石墨残留可保留外形而掩盖金属损失。拼合板缝积水，锈胀顶开板件。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 34,
      "key": "08-034",
      "title": "盐分与水位",
      "zh": "氯盐使表面持湿，遮蔽处易积沉积物。飞溅区和水下构件需考虑干湿交替及机械磨蚀。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 35,
      "key": "08-035",
      "title": "砌体内的铁件",
      "zh": "水到达隐蔽金属后锈胀可撑裂包覆砌体。调查需查档、目检、探隐蔽、测量试验并说明不确定性。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 36,
      "key": "08-036",
      "title": "调查计划",
      "zh": "先明确结构问题，记录改动，保留涂层证据，再选深化调查。内窥镜视野有限，开孔位置需事先商定。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 37,
      "key": "08-037",
      "title": "隐蔽缺陷",
      "zh": "查板后水分和铸造厚度不均。校准超声测厚，绘剩余完好截面分布。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 38,
      "key": "08-038",
      "title": "涂层与损伤解释",
      "zh": "漆层保存历史，取样记录位置，老化会改色，清除前识别危害。损伤还可能来自超载、约束丧失、位移、撞击、火或制造缺陷，可与腐蚀叠加。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 39,
      "key": "08-039",
      "title": "渗透与磁粉",
      "zh": "渗透检测需清洁相容表面，发现表面开口缺陷。磁粉法利用漏磁场吸附磁粉，适用于铁磁材料。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 40,
      "key": "08-040",
      "title": "超声与报告",
      "zh": "根据内部界面反射识别异常，结合标定和几何解读。报告按位置记录成因、结构影响、结果、不确定性、优先级和复检安排。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 41,
      "key": "08-041",
      "title": "最小干预",
      "zh": "保留完好原物，结合受力需求解释裂缝，治理损伤机制，保证可靠传力与工艺相容，记录决定并安排维护。施工期间怎样保持稳定？",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 42,
      "key": "08-042",
      "title": "荷载分担与热修",
      "zh": "新增构件可减轻原件需求，刚度改变分配，须安排参与受力的顺序。拆卸有风险，热作会改变材料行为并需考虑现场防火。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 43,
      "key": "08-043",
      "title": "热源与钎焊",
      "zh": "火焰和电弧不同，热输入影响邻近金属，需按工艺控制预热与冷却。软钎焊和硬钎焊中填料金属先于母材熔化，表面准备决定黏结。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 44,
      "key": "08-044",
      "title": "熔焊",
      "zh": "铸铁气焊令母材局部熔化，对温度梯度敏感。手工电弧焊用药皮保护熔池，先确认钢材可焊性。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 45,
      "key": "08-045",
      "title": "气保焊与锻焊",
      "zh": "MIG/MAG 连续送丝并以惰性或活性气体保护熔池。锻焊靠热态加工使表面结合，传统熟铁常用。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 46,
      "key": "08-046",
      "title": "热铆与换铆",
      "zh": "热铆钉填充孔洞，成形钉头夹持构件。更换时保持稳定并保护板和孔。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 47,
      "key": "08-047",
      "title": "铸铁冷修",
      "zh": "避免大幅热循环，仍需可靠机械传力。盖板跨过缺陷，由紧固件把力传向两侧。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 48,
      "key": "08-048",
      "title": "螺柱与纤维补强",
      "zh": "螺纹件跨越断口，受剩余截面限制。粘贴纤维靠胶层传力，需检查端部剥离和锚固。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 49,
      "key": "08-049",
      "title": "金属缝合",
      "zh": "锁键或销钉跨缝，借孔形成机械咬合。适合不宜加热处，受壁厚和可达性限制。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 50,
      "key": "08-050",
      "title": "表面准备",
      "zh": "评估金属和原漆，选择可控清理，触及板缝等薄弱处。去松锈和污染，保留有价值的完好原物，清洁度及粗糙度符合体系后再涂装。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 51,
      "key": "08-051",
      "title": "旧漆证据与风险",
      "zh": "先记录有意义的历史层，考虑铅和铬酸盐检测、围护与废物处理。热剥离可能损伤周边，化学残留影响黏结，应小范围试验。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 52,
      "key": "08-052",
      "title": "涂装顺序与干磨料",
      "zh": "先治进水并修完构件，再去污染、验基面、按条件涂装。磨料和压力影响表面轮廓，试验控制历史金属损失，按涂装要求验收。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 53,
      "key": "08-053",
      "title": "湿磨料和水射流",
      "zh": "水可抑尘，需收集污染废水并检查闪锈及添加剂相容性。水射流效果受压力、喷嘴、可达性影响，可能保留原粗糙度，涂前查盐和闪锈。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 54,
      "key": "08-054",
      "title": "历史涂饰",
      "zh": "保护与外观并重，漆层和颜色保存早期设计证据，新处理需适配保留材料。包浆保护有限，要结合现况和环境。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 55,
      "key": "08-055",
      "title": "镀锌与漆膜",
      "zh": "清理、浸镀会影响原件，评估空腔、排液和变形并试做。颜料赋色及其他性能，黏结剂成连续膜，溶剂或水帮助施工。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 56,
      "key": "08-056",
      "title": "传统颜料与饰面",
      "zh": "铅白、铅丹用途各异，氧化物及铬酸盐需鉴别，颜色不能确定成分或安全性。清漆、沥青饰面老化不同，贴金依赖底层，清除前记录试验。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 57,
      "key": "08-057",
      "title": "现代涂层",
      "zh": "底漆接触基材，中间层构筑防护，面漆提供颜色和耐候性。按暴露和旧漆比较醇酸、水性、环氧、聚氨酯体系，核实富锌底漆要求和层间相容。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 58,
      "key": "08-058",
      "title": "转锈剂与施工",
      "zh": "先除松锈和盐，转锈剂处理残锈但不能恢复截面。刷、滚、喷涂受几何与空间制约，边缘难点先做条带预涂。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 59,
      "key": "08-059",
      "title": "检查与热喷涂",
      "zh": "涂前查环境和处理状况，施工及完工检查湿膜和干膜，记录缺陷、修补及复检通道。热喷锌或铝依赖基面附着，按体系封闭、罩面和检验。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 60,
      "key": "08-060",
      "title": "Corona 人行桥",
      "zh": "威尼斯1850–1852年铸铁桥。以脆断、撞击、室内和现场证据、芳纶纤维复材 AFRP 与监测为线索。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 61,
      "key": "08-061",
      "title": "撞击环境",
      "zh": "铸铁受拉延性低，邻桥损伤触发调查。水上交通带来撞击情景，也限制现场施工。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 62,
      "key": "08-062",
      "title": "加固前调查",
      "zh": "检查材质及铸件，测试黏结、环境影响和试件破坏模式。清洁基底并试贴。区分试件证据与桥梁证据。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 63,
      "key": "08-063",
      "title": "两种试验",
      "zh": "带缺口铸铁试件四点弯曲比较补强布局，夏比冲击试验比较加固组与对照组吸收能量。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 64,
      "key": "08-064",
      "title": "数值与现场",
      "zh": "模拟给定质量和速度，假定接触、支承、材料及黏结模型，结论需判断。现场处理基面和底漆、铺纤维及树脂、控制环境和固化并留档。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 8,
      "j": 65,
      "key": "08-065",
      "title": "加固后",
      "zh": "建立初始状态和响应基线，重复检查黏结界面。提问与讨论。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 1,
      "key": "09-001",
      "title": "历史建筑迁移",
      "zh": "Zhen Zhang，2026年10月28日。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 2,
      "key": "09-002",
      "title": "提纲",
      "zh": "概念、整体迁移设计、施工和案例。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 3,
      "key": "09-003",
      "title": "迁移定义",
      "zh": "把结构从一处移至另一处。可拆解后重组，如大型木构或砌体，也可整体运输。关键是保持完整性和使用功能。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 4,
      "key": "09-004",
      "title": "运动方式",
      "zh": "从原址到新址可平移、旋转或两者组合。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 5,
      "key": "09-005",
      "title": "迁移动机",
      "zh": "城市更新、买方或业主意愿（景观、卖地留房）、保护有历史价值或原址处境危险的建筑。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 6,
      "key": "09-006",
      "title": "上海音乐厅",
      "zh": "建于1930年。因城市更新于2003年迁移，初升1.7 m，平移66.46 m。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 7,
      "key": "09-007",
      "title": "迁移分步",
      "zh": "先脱离原基础顶升1.7 m，向东南移动约66.4 m，再提升1.68 m，落到新基座。两页对水平距离的精度不同。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 8,
      "key": "09-008",
      "title": "城市更新现场",
      "zh": "航拍对照建筑、轨道与道路的空间关系。",
      "en": [],
      "extra": "The aerial view shows the moving route in relation to the surrounding roads.",
      "img": ""
    },
    {
      "i": 9,
      "j": 9,
      "key": "09-009",
      "title": "业主需求",
      "zh": "智利奇洛埃岛搬屋实例。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 10,
      "key": "09-010",
      "title": "液压台车",
      "zh": "美国特拉华州纽瓦克住宅搬移。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 11,
      "key": "09-011",
      "title": "历史保护",
      "zh": "上海玉佛寺大殿2017年9月开始北移30.66 m、顶升1.05 m，课件记15天。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 12,
      "key": "09-012",
      "title": "与重建比较",
      "zh": "课件估计节约成本30%–60%、时间25%–30%，并减少建筑垃圾、扬尘和噪声。适用性取决于具体项目。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 13,
      "key": "09-013",
      "title": "技术史",
      "zh": "19世纪60年代新西兰新普利茅斯的房屋搬迁。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 14,
      "key": "09-014",
      "title": "20世纪初体系",
      "zh": "顶升与支承、平移轨道、推或拉的牵引系统、旋转技术。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 15,
      "key": "09-015",
      "title": "美国爱荷华大学",
      "zh": "1899年搬迁约6000吨的科学馆，今 Calvin Hall。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 16,
      "key": "09-016",
      "title": "科学馆设备",
      "zh": "675根6英寸滚轴，800台千斤顶与木托梁顶升支承，30台千斤顶推进，螺旋千斤顶实现180°转向。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 17,
      "key": "09-017",
      "title": "纽约帝国剧院",
      "zh": "1912年建，约3700吨。1997年整体脱离基础向西移动168英尺，约51 m。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 18,
      "key": "09-018",
      "title": "托换手绘",
      "zh": "柱两侧设置支承，通过横梁把柱荷载转至千斤顶。",
      "en": [],
      "extra": "The beam picks up the column load and transfers it to jacks on either side.",
      "img": ""
    },
    {
      "i": 9,
      "j": 19,
      "key": "09-019",
      "title": "移动层剖面",
      "zh": "读图时沿上部柱、支承构件、滑动界面到临时基础依次说明。",
      "en": [],
      "extra": "The temporary foundation supports the moving assembly beneath the column.",
      "img": ""
    },
    {
      "i": 9,
      "j": 20,
      "key": "09-020",
      "title": "推进机构",
      "zh": "图示千斤顶、反力构件和轨道的相对位置。",
      "en": [],
      "extra": "The jack pushes against a reaction bracket along the track.",
      "img": ""
    },
    {
      "i": 9,
      "j": 21,
      "key": "09-021",
      "title": "水路迁移",
      "zh": "约165吨、3200平方英尺的建筑由驳船从 Patchogue 运至火岛 Davis Park。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 22,
      "key": "09-022",
      "title": "舒伯特剧院",
      "zh": "1999年美国明尼苏达州迁移路线。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 23,
      "key": "09-023",
      "title": "平板车轮组",
      "zh": "观察运输平台下的轮组。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 24,
      "key": "09-024",
      "title": "自行式模块运输车 SPMT",
      "zh": "密集多轮平台，可运输大型桥段、炼油设备、电机等超出普通卡车能力的重物。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 25,
      "key": "09-025",
      "title": "多轮运输实例",
      "zh": "房屋及大体量构件由多轴车组承托。",
      "en": [],
      "extra": "Several axle lines distribute the load under the transport platform.",
      "img": ""
    },
    {
      "i": 9,
      "j": 26,
      "key": "09-026",
      "title": "哥本哈根机场",
      "zh": "1999年9月18至19日夜间临时关闭机场，用755个计算机遥控车轮将 Lauritzen 航站楼跨跑道运送超过2 km。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 27,
      "key": "09-027",
      "title": "整体平移示意",
      "zh": "上部结构、托换平台、滚轴、轨道、下托梁构成竖向传力链，液压千斤顶借反力架推移。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 28,
      "key": "09-028",
      "title": "各系统职责",
      "zh": "原址、沿途及新址都需要支承与路径。平台托住建筑并向梁传力，有滚动、滑动、轮式三类，还要设计平台与新基础连接。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 29,
      "key": "09-029",
      "title": "迁前调查",
      "zh": "收集岩土、设计、施工、使用及环境资料，核查总沉降、差异沉降、倾斜、沿途地基承载力、构件强度和裂缝。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 30,
      "key": "09-030",
      "title": "沉降类型",
      "zh": "均匀沉降一般不开裂，整体倾斜常少裂，差异沉降引起相对变形时易开裂。",
      "en": [],
      "extra": "Uniform settlement, tipping settlement and differential settlement have different effects on cracking.",
      "img": ""
    },
    {
      "i": 9,
      "j": 31,
      "key": "09-031",
      "title": "差异沉降定义",
      "zh": "两点竖向沉降量之差，图示最大最小值及点距 L。",
      "en": [],
      "extra": "Differential settlement is the difference in vertical movement between two points.",
      "img": ""
    },
    {
      "i": 9,
      "j": 32,
      "key": "09-032",
      "title": "比萨斜塔",
      "zh": "由倾斜引入地基变形问题。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 33,
      "key": "09-033",
      "title": "照片提问",
      "zh": "借游客借位“扶塔”讨论倾斜能否靠简单反推解决。",
      "en": [],
      "extra": "What evidence would explain the tilt of the tower?",
      "img": ""
    },
    {
      "i": 9,
      "j": 34,
      "key": "09-034",
      "title": "比萨多塔倾斜",
      "zh": "课件以反问引导区分设计意图与地基变形。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 35,
      "key": "09-035",
      "title": "地层剖面",
      "zh": "识别粉土、砂层、不同深度黏土、地下水与基础位置。",
      "en": [],
      "extra": "The soil profile shows layers of sand, silt and clay beneath the foundation.",
      "img": ""
    },
    {
      "i": 9,
      "j": 36,
      "key": "09-036",
      "title": "纠倾案例",
      "zh": "课件图示约830吨铅块配重及取土纠倾。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 37,
      "key": "09-037",
      "title": "墨西哥城",
      "zh": "建筑沉降实例。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 38,
      "key": "09-038",
      "title": "历史建筑裂缝",
      "zh": "记录裂缝位置和走向，再联系变形。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 39,
      "key": "09-039",
      "title": "印度古吉拉特邦",
      "zh": "历史建筑受损实例。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 40,
      "key": "09-040",
      "title": "分材料加固",
      "zh": "混凝土可增大截面、预应力、粘钢或碳纤维。木构可钢丝或纤维缠绕、夹板、局部托换。砌体可夹板、灌浆、钢框架。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 41,
      "key": "09-041",
      "title": "混凝土",
      "zh": "增大截面法。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 42,
      "key": "09-042",
      "title": "预应力",
      "zh": "通过预先施力调整构件受力。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 43,
      "key": "09-043",
      "title": "外贴加固",
      "zh": "对比粘贴碳纤维与粘钢。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 44,
      "key": "09-044",
      "title": "木结构",
      "zh": "观察托梁、临时支撑、斜撑和夹固细部。",
      "en": [],
      "extra": "The photographs show supports, bracing and metal fittings used in timber repairs.",
      "img": ""
    },
    {
      "i": 9,
      "j": 45,
      "key": "09-045",
      "title": "砌体结构",
      "zh": "灰缝嵌筋、网层及钢框支撑照片。",
      "en": [],
      "extra": "The images show how a crack can be bridged at the bed joints and how a wall may be reinforced.",
      "img": ""
    },
    {
      "i": 9,
      "j": 46,
      "key": "09-046",
      "title": "裂缝处理",
      "zh": "对照注填、跨缝连接等工序。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 47,
      "key": "09-047",
      "title": "荷载组合",
      "zh": "恒、活、风、地震及移动牵引力。区分仅迁移期受力的临时构件和永久构件，后者风震作用可按新建情形考虑。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 48,
      "key": "09-048",
      "title": "临时工况假设",
      "zh": "课件例对仅迁移期工作的构件采用十年一遇风并忽略地震，低速移动引起的加速度较小。这是课件假定，不能直接套用到其他项目。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 49,
      "key": "09-049",
      "title": "牵引系统",
      "zh": "滚轴式、滑动式和轮式。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 50,
      "key": "09-050",
      "title": "滚轴式",
      "zh": "阻力小、快、振动小、操作方便，但重压下滚轴会变形。课件列直径40–100 mm，可用实心钢或填高强混凝土、聚合物的无缝钢管。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 51,
      "key": "09-051",
      "title": "滚轴布置",
      "zh": "整体布置与局部布置，联系承重墙和承重柱位置。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 52,
      "key": "09-052",
      "title": "滑动和轮式",
      "zh": "滑动平稳、抗风好、振动小、操作方便但摩擦大。课件将普通轮式用于较轻结构长距离移动，另见重型 SPMT。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 53,
      "key": "09-053",
      "title": "启动牵引",
      "zh": "所示试验中启动牵引力较移动中高约25%。看峰值与稳定段的区别。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 54,
      "key": "09-054",
      "title": "直径效应",
      "zh": "本试验中滚轴直径增大，启动牵引力减小，摩擦系数约0.015–0.03。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 55,
      "key": "09-055",
      "title": "现场测试",
      "zh": "现场摩擦系数约0.036–0.08，图示启动牵引力随建筑重量近似线性增加。勿混用实验室范围。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 56,
      "key": "09-056",
      "title": "估算公式",
      "zh": "F=kfG，G 为重量，f 为摩擦系数，k 计入直径、滚轴压力及轨道平整度，通常1.5–2.0。该式未计润滑，课件估计润滑可减牵引力约25%。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 57,
      "key": "09-057",
      "title": "顶推",
      "zh": "反力架在建筑后方。移动后要在千斤顶后续设反力架，不便长距离施工。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 58,
      "key": "09-058",
      "title": "牵拉",
      "zh": "反力架在建筑前方，高强钢绞线一端接千斤顶，另一端接平台。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 59,
      "key": "09-059",
      "title": "托换平台",
      "zh": "与原承重构件可靠连接，接收竖向荷载并有效传递水平力，尽量少影响上部结构。强度和刚度要足以控制破坏与变形。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 60,
      "key": "09-060",
      "title": "平台构造",
      "zh": "夹板、托梁和斜撑，观察墙或柱下荷载如何交给梁系。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 61,
      "key": "09-061",
      "title": "托梁与轨道",
      "zh": "保证平整、足够反力、刚度和强度，控制大变形及破坏。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 62,
      "key": "09-062",
      "title": "三段基础",
      "zh": "原址基础、沿途基础、新址基础需连续交接。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 63,
      "key": "09-063",
      "title": "操作流程",
      "zh": "选址、许可、准备新址、顶升、移动、恢复旧址。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 64,
      "key": "09-064",
      "title": "玉佛寺大雄宝殿",
      "zh": "2017年9月2日为保护性修缮启动整体迁移，计划约两周内北移30.66 m并抬高1.05 m。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 65,
      "key": "09-065",
      "title": "玉佛寺照片",
      "zh": "大雄宝殿正立面。",
      "en": [],
      "extra": "This is the main hall of the Jade Buddha Temple in Shanghai.",
      "img": ""
    },
    {
      "i": 9,
      "j": 66,
      "key": "09-066",
      "title": "厦门汽车站",
      "zh": "约3万吨客运站整体水平迁移，对比2019年2月21日和4月1日。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 67,
      "key": "09-067",
      "title": "迁移动机",
      "zh": "2015年建成，地上三层、地下两层，为高铁项目迁至邻街。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 68,
      "key": "09-068",
      "title": "转向",
      "zh": "建筑长162 m、宽33.6 m，绕一侧水平转90°，远端移动路径达288 m。各点路径不同。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 69,
      "key": "09-069",
      "title": "步进顶推",
      "zh": "532台液压千斤顶在顶升后可向前移动，连续24小时运行，每日推进约10–20 m。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 70,
      "key": "09-070",
      "title": "发展趋势",
      "zh": "效率提升、智能化与网络化。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 9,
      "j": 71,
      "key": "09-071",
      "title": "结束页",
      "zh": "谢谢。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 1,
      "key": "10-001",
      "title": "建成遗产饰面材料保护导论",
      "zh": "戴仕炳教授，同济大学历史建筑保护实验中心。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 2,
      "key": "10-002",
      "title": "同济校门五问",
      "zh": "是否为遗产建筑？是什么饰面材料？发现哪些病害？修复施工方案怎样写？是否需要许可？",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 3,
      "key": "10-003",
      "title": "提纲",
      "zh": "遗产饰面材料类型、保护指南与流程、水刷石的保护修复。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 4,
      "key": "10-004",
      "title": "木材",
      "zh": "传统木构的大木作、小木作及木结构工业遗产均大量使用木材。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 5,
      "key": "10-005",
      "title": "木门窗与色彩",
      "zh": "木材也作装饰。清漆或彩色涂层既保护构件，又承载历史和科学信息。例为上海新华路315号的表层与底层。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 6,
      "key": "10-006",
      "title": "真实性",
      "zh": "木材体现建筑遗产的真实性，应优先保护修复原木构，其他途径不可行时才考虑更换或重建。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 7,
      "key": "10-007",
      "title": "木雕细部",
      "zh": "观察雕刻、表面色层与局部缺损，先记录再决定干预。",
      "en": [],
      "extra": "The carved wood retains surface finishes that may provide evidence of earlier decoration.",
      "img": ""
    },
    {
      "i": 10,
      "j": 8,
      "key": "10-008",
      "title": "平遥城墙",
      "zh": "内侧土饰面体现历史价值，不能因砖显得更耐用就把土面换成砖。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 9,
      "key": "10-009",
      "title": "夯土遇水",
      "zh": "多数历史土材料不耐水，图示16世纪夯土接触水24小时后的变化。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 10,
      "key": "10-010",
      "title": "山西土灰抹面",
      "zh": "承载壁画及彩饰，兼有装饰和防风化功能，不宜直接换成水泥抹灰。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 11,
      "key": "10-011",
      "title": "传统工法",
      "zh": "卵石、河砂、石灰、桐油夯成灰土类基础，夯土墙外用土和石灰抹面，按原材料与工艺修复。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 12,
      "key": "10-012",
      "title": "天然石材",
      "zh": "当地资源、岩性和运输决定用石差异。长城的基础、填充、门和题刻都可用石。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 13,
      "key": "10-013",
      "title": "传统石作",
      "zh": "台基、墙、栏杆、铺地、柱础、碑塔、石雕和石券。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 14,
      "key": "10-014",
      "title": "成因分类",
      "zh": "岩浆冷却成火成岩；碎屑、生物物质堆积或化学沉淀成沉积岩；原岩经高温高压改变成变质岩。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 15,
      "key": "10-015",
      "title": "成分分类",
      "zh": "硅酸盐类以砂岩为例，图示砂岩纪念物和重庆城墙。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 16,
      "key": "10-016",
      "title": "碳酸盐石材",
      "zh": "龙门石窟白云质灰岩、花山灰岩崖画、长城题刻、故宫白云石大理岩、汉代石塔雕刻和明定陵地宫。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 17,
      "key": "10-017",
      "title": "太湖青石",
      "zh": "课件例为化学或碎屑沉积灰岩，抗压可达100 MPa，孔隙率和吸水率低，硬度约3–3.5，易雕刻，需留意酸雨和碱影响。",
      "en": [],
      "extra": "The lecture describes a dense limestone with low water absorption and a surface that is easy to carve.",
      "img": ""
    },
    {
      "i": 10,
      "j": 18,
      "key": "10-018",
      "title": "广东路102号",
      "zh": "宁波青石做立面，花岗岩用于基础、窗框和台阶。留意绿色火山岩等自然古锈与清洗效果。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 19,
      "key": "10-019",
      "title": "上海浦发银行",
      "zh": "主立面为花岗岩，部分起皮劣化。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 20,
      "key": "10-020",
      "title": "雷士德工学院",
      "zh": "课件指出石灰石较少用于外饰面，奠基石可能来自欧洲。原页英文写 limestone，中文写大理石，材质须另查。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 21,
      "key": "10-021",
      "title": "花岗岩结壳",
      "zh": "表面壳层是一类较难预防的风化表现。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 22,
      "key": "10-022",
      "title": "黏土砖",
      "zh": "中国重要的结构和饰面材料。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 23,
      "key": "10-023",
      "title": "明长城",
      "zh": "河北金山岭的铭文砖及砖雕照壁反映烧结砖的广泛使用。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 24,
      "key": "10-024",
      "title": "传统砖窑",
      "zh": "2008年江苏泰州实例，旧窑改烧工艺花盆，课件提示能耗高。",
      "en": [],
      "extra": "An old brick kiln in Taizhou was adapted to produce decorative flowerpots.",
      "img": ""
    },
    {
      "i": 10,
      "j": 25,
      "key": "10-025",
      "title": "清水砖墙",
      "zh": "上海红青砖混砌和清水红砖，实例包括塘沽路390号及原总商会。",
      "en": [],
      "extra": "Exposed brickwork in Shanghai can combine red and grey bricks.",
      "img": ""
    },
    {
      "i": 10,
      "j": 26,
      "key": "10-026",
      "title": "近现代砖",
      "zh": "上海泰山砖为表面粗糙的陶土烧制砖，天津有疙瘩砖。另见过烧砖、缸砖与面砖。",
      "en": [],
      "extra": "The examples include rough-faced clay bricks and overburnt bricks.",
      "img": ""
    },
    {
      "i": 10,
      "j": 27,
      "key": "10-027",
      "title": "石灰与水泥",
      "zh": "1796年罗马水泥、1824年波特兰水泥专利，1851年伦敦万国博览会后水泥逐渐现代化，水泥及石灰混合饰面普及。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 28,
      "key": "10-028",
      "title": "石灰抹灰",
      "zh": "19世纪末至20世纪30年代中国仍大量用石灰。外墙石灰抹灰、土灰基层上的石灰浆刷面都属建筑饰面。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 29,
      "key": "10-029",
      "title": "新加坡峇峇屋",
      "zh": "1895年建，室内除木材外也用石灰灰塑、瓷砖及花岗岩。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 30,
      "key": "10-030",
      "title": "装饰灰塑",
      "zh": "图示峇峇屋不同图案、色彩和质感的石灰装饰。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 31,
      "key": "10-031",
      "title": "石灰种类",
      "zh": "气硬石灰含钙质 CL、镁质 DL；具水硬性的有天然水硬石灰 NHL、调合石灰 FL、水硬石灰 HL。表按生产方式及28天强度区分，不能只凭强度等级选保护用灰。",
      "en": [],
      "extra": "Air lime and hydraulic lime differ in how they harden. Compatibility with the historic substrate matters.",
      "img": ""
    },
    {
      "i": 10,
      "j": 32,
      "key": "10-032",
      "title": "混凝土即饰面",
      "zh": "英国格伦芬南高架桥、考文垂大教堂及上海1933老场坊。清水混凝土的表面构造本身有价值。",
      "en": [],
      "extra": "The texture of exposed concrete can be part of its heritage value.",
      "img": ""
    },
    {
      "i": 10,
      "j": 33,
      "key": "10-033",
      "title": "混凝土艺术",
      "zh": "雕塑与局部材质照片。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 34,
      "key": "10-034",
      "title": "材料外观",
      "zh": "雕塑与桥梁并列，比较成形、表面及使用环境。",
      "en": [],
      "extra": "Compare the surface of the sculpture with the exposed concrete of the bridge.",
      "img": ""
    },
    {
      "i": 10,
      "j": 35,
      "key": "10-035",
      "title": "法兰克福 Römerstadt",
      "zh": "1927–1928年建的住宅区堡墙。为保存并加固钢筋锈蚀的挡墙，研究修复砂浆、抹灰及涂装体系。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 36,
      "key": "10-036",
      "title": "锈蚀与相容",
      "zh": "钢筋外露、墙顶受损。抹灰和涂层拟减少水和 CO₂ 进入、减缓碱度下降，并在性能和外观上与原物协调。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 37,
      "key": "10-037",
      "title": "保存原物",
      "zh": "分析堡墙混凝土、外层砂浆及其损伤，兼顾保存旧材料和防腐。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 38,
      "key": "10-038",
      "title": "美因茨朱庇特柱复制品",
      "zh": "开发浆层和涂装体系以保护原夯筑混凝土。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 39,
      "key": "10-039",
      "title": "薄片观察",
      "zh": "人造石上硅溶胶硅酸盐浆层黏结较好，可见气孔和不透明聚合物终饰层。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 40,
      "key": "10-040",
      "title": "仿石装饰砂浆",
      "zh": "包括拉毛、水磨石、水刷石、干粘石、斩假石等。水泥及颜料控制基色，石粒、玻璃、矿渣、陶粒等控制质感，施工和后处理决定表面。",
      "en": [],
      "extra": "The binder, aggregate and finishing technique together determine the appearance of imitation stone.",
      "img": ""
    },
    {
      "i": 10,
      "j": 41,
      "key": "10-041",
      "title": "保守修复",
      "zh": "Powys 1929年观点强调保存和重新展现老建筑的生命力，避免用复制品取代残损或缺失细部。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 42,
      "key": "10-042",
      "title": "少而有效的干预",
      "zh": "保护探索应优先采用可靠方法，尽量少扰动原物。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 43,
      "key": "10-043",
      "title": "历史抹灰与真实性",
      "zh": "尽技术所能保留原物。初始材料、有历史意义的后加层、传统工艺修补均可能传达价值。为保护其他构件，有时需要重新抹灰。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 44,
      "key": "10-044",
      "title": "预防性保护",
      "zh": "识别并降低潜在危害，通过有意识地控制周边环境预防或延缓遗产劣化。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 45,
      "key": "10-045",
      "title": "保护流程图",
      "zh": "检查诊断→评估需求→选择保护或修复措施→计划组织→实施→评价结果→提出后期维护建议。",
      "en": [],
      "extra": "Examination and diagnosis inform the assessment of needs, the choice of actions and subsequent care.",
      "img": ""
    },
    {
      "i": 10,
      "j": 46,
      "key": "10-046",
      "title": "价值评估",
      "zh": "结合照片讨论损坏部位、结构和石材细部各自值得保留的证据。",
      "en": [],
      "extra": "I would first identify the features that carry heritage value and record their condition.",
      "img": ""
    },
    {
      "i": 10,
      "j": 47,
      "key": "10-047",
      "title": "病害测绘",
      "zh": "调查或分析病害性质及原因，将位置和状态记录在图上，照片与图例互相对照。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 48,
      "key": "10-048",
      "title": "干预分类",
      "zh": "修复包括结构性与非结构性两类干预。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 49,
      "key": "10-049",
      "title": "结构性干预",
      "zh": "稳定支承结构以保存饰面。历史砌体砌筑和勾缝时石灰砂浆常较相容。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 50,
      "key": "10-050",
      "title": "非结构性措施",
      "zh": "保留重要痕迹并清洁，砖石可复砌、保存、塑形修补或局部掏换。接缝兼顾历史和新功能，也可评估渗透加固、憎水、防水与控湿。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 51,
      "key": "10-051",
      "title": "上海理工大学石柱",
      "zh": "绿色火山碎屑岩受自然作用和不当修复损坏。2008年例示敷贴清洁与石灰、岩屑修补，图示7天后状态。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 52,
      "key": "10-052",
      "title": "脱层抹灰保护图",
      "zh": "图中先临时支承，清理空隙内松散物，分阶段由下向上灌注，再修补孔槽，保留原抹面。",
      "en": [],
      "extra": "The diagram shows how detached render can be supported, grouted in stages and retained in place.",
      "img": ""
    },
    {
      "i": 10,
      "j": 53,
      "key": "10-053",
      "title": "注浆",
      "zh": "将脱层抹灰重新与基层连接。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 54,
      "key": "10-054",
      "title": "监测",
      "zh": "通过不同时期的照片了解病害发展及保护措施的耐久性。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 55,
      "key": "10-055",
      "title": "专题",
      "zh": "水刷石，又名上海批荡的保护与修复。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 56,
      "key": "10-056",
      "title": "抹灰词汇",
      "zh": "mortar 为胶凝料与砂形成的砂浆，plaster 泛指抹灰，stucco 强调装饰性抹面，render 在本课指外墙抹灰。注意区别建筑效果图语境。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 57,
      "key": "10-057",
      "title": "水刷石定义",
      "zh": "由无机胶凝料、骨料和可选颜料组成。现场手工抹制或预制成形，在初凝前洗去表面浆体露出骨料。常以水泥为基础，可配石灰或天然水硬石灰，骨料可为砂、石屑、玻璃和矿渣。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 58,
      "key": "10-058",
      "title": "调色与配料",
      "zh": "玻璃、矿渣、电气石可呈黑色，方解石、汉白玉、牡蛎壳可呈白色，花岗岩或灰岩呈灰色，砂等可呈黄色。不同水泥、钙质石灰、石粉及颜料调整颜色、强度和凝结。",
      "en": [],
      "extra": "Glass, slag, stone and shell fragments can change the colour and texture of the finish.",
      "img": ""
    },
    {
      "i": 10,
      "j": 59,
      "key": "10-059",
      "title": "传播与发展",
      "zh": "课件推测工艺可能源于日本，随后传入台湾、大连，约1906–1911年到上海，1920–1937年进一步发展成流行高档的上海批荡，确切年代保留疑问。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 60,
      "key": "10-060",
      "title": "大连石涂",
      "zh": "1905–1945年商业和住宅均可见，天然河砂或海砂作骨料，面层较薄。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 61,
      "key": "10-061",
      "title": "地域差异",
      "zh": "廉价仿石工艺在上海演变成时尚高档饰面。若直接用上海工法修大连历史石涂，可能破坏地方工艺证据。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 62,
      "key": "10-062",
      "title": "历史样本",
      "zh": "2009–2010年研究展示不同时期上海批荡。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 63,
      "key": "10-063",
      "title": "就地取材",
      "zh": "上海花岗岩加黑色矿渣，福建石狮花岗岩加白色牡蛎壳，骨料由单色向多色发展。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 64,
      "key": "10-064",
      "title": "1930年代代表配方",
      "zh": "花岗岩、黑玻璃和白色波特兰水泥仿花岗岩。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 65,
      "key": "10-065",
      "title": "广州吉祥坊1号",
      "zh": "用有色水泥作胶凝料，形成红色水刷石。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 66,
      "key": "10-066",
      "title": "优缺点",
      "zh": "仿花岗岩、易塑形、节省资源、价格适中，完好无裂时耐久防雨。粗糙表面容易积污。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 67,
      "key": "10-067",
      "title": "国华大楼",
      "zh": "2020年研究区分天然花岗岩、带水刷石饰面的预制人造石和手工水刷石，修复前做样板试验。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 68,
      "key": "10-068",
      "title": "典型病害",
      "zh": "开裂、污渍、生物附着、脱层、表面侵蚀，特别是水泥胶凝料和方解石等矿物的流失。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 69,
      "key": "10-069",
      "title": "腾凤里教训",
      "zh": "误判价值和缺乏修缮标准导致凿除重做或覆盖，损失历史信息且难逆转。",
      "en": [],
      "extra": "Removing or covering the original finish can erase historical evidence.",
      "img": ""
    },
    {
      "i": 10,
      "j": 70,
      "key": "10-070",
      "title": "陕西南路202号",
      "zh": "辨认分期肌理及抹、喷、盖、刷四种整饬方式。",
      "en": [],
      "extra": "Different campaigns of repair have left different surface textures.",
      "img": ""
    },
    {
      "i": 10,
      "j": 71,
      "key": "10-071",
      "title": "修复前调查",
      "zh": "饰面可揭示重要历史时期、标语等事件、建造翻修顺序、原设计质感与色彩、材料配比及技法。由此决定清除、显露、保留、新饰面选择和修补砂浆开发。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 72,
      "key": "10-072",
      "title": "澳门",
      "zh": "修复前比较不同时期的水刷石样本。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 73,
      "key": "10-073",
      "title": "典型三层",
      "zh": "由里向外为找平层、清浆黏结层、露骨料面层。砖或混凝土基层另计。青岛例面层约8 mm，层次可辅助断代。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 74,
      "key": "10-074",
      "title": "地域与年代",
      "zh": "大连单层石涂、部分两层及青岛等三层实例，广州和上海也有差异。材料与工法能提供地域和断代证据。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 75,
      "key": "10-075",
      "title": "原址保护",
      "zh": "锚固、注浆、修补、防护。理想修补匹配石子种类与粒径、胶凝料、工艺和形制，通常避免不透明涂层覆盖。",
      "en": [],
      "extra": "Pinning, injection and local patching may retain the original finish. An opaque coating would conceal the texture.",
      "img": ""
    },
    {
      "i": 10,
      "j": 76,
      "key": "10-076",
      "title": "上海美国领事馆办公楼",
      "zh": "1921年建，法国文艺复兴式砖混别墅，红瓦四坡顶。课件列1994年和2003年认定及1997、2003–2005年修缮。2020年方案含调查检测、配比工艺研究、材料与指导。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 77,
      "key": "10-077",
      "title": "领事馆病害图",
      "zh": "观察窗边、栏杆和立柱处变色、流痕及表面损失，不能仅凭照片确认空鼓。",
      "en": [],
      "extra": "Staining is visible near the balustrade. A close inspection is needed to confirm the cause.",
      "img": ""
    },
    {
      "i": 10,
      "j": 78,
      "key": "10-078",
      "title": "饰面分型",
      "zh": "墙和柱用 A 型，窗套用 B 型。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 79,
      "key": "10-079",
      "title": "剖面比较",
      "zh": "对照 A 型柱与 B 型的面层、底层和石灰膏。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 80,
      "key": "10-080",
      "title": "深棕玻璃",
      "zh": "放大观察看似黑色的颗粒，识别原有深棕色玻璃。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 81,
      "key": "10-081",
      "title": "A 型修补配方",
      "zh": "课件认为历史水泥接近浅灰色 NHL5。现代试配按质量为白水泥42.5占50%、普通硅酸盐水泥42.5占40%、高钙熟石灰占10%，同类花岗岩配电气石替代深棕玻璃。可能偏强，需验证底面层相容性。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 82,
      "key": "10-082",
      "title": "领事馆保护方案",
      "zh": "先清植被、疏通檐沟落水管，处理苔藻。建议蒸汽和 EDTA 改性敷贴，保留古锈并减盐，明确不用压力水洗。约45°C温水刷洗温和但费工且难防复生。微裂可用天然水硬石灰、矿物填料及减水剂制浆，按需先缝合，浅裂可用面层胶凝料。空鼓区可不锈钢螺钉约束并注入微纳石灰，脱离块清理后用石灰类黏结砂浆原位复装，缺失处局部补配。课件举混合胶凝料与河砂质量比1∶4。预制装饰先记录剥落区，再处理钢筋锈蚀、防腐、黏结和恢复面层。可评估透明浸渍对水和 CO₂ 吸收的影响。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 83,
      "key": "10-083",
      "title": "实验室试配图",
      "zh": "看原样碎片、筛分、称量、配料和制样，理解配方怎样复核。",
      "en": [],
      "extra": "The photographs show sampling, sieving, weighing and preparing trial mixes.",
      "img": ""
    },
    {
      "i": 10,
      "j": 84,
      "key": "10-084",
      "title": "现场质量控制",
      "zh": "疫情期间实验室验证配方并预拌分装，现场只加水，缩短施工时间。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 85,
      "key": "10-085",
      "title": "城市更新中的新作",
      "zh": "新建筑也能使用水刷石，修补可识别，区分原有部分与新作。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 86,
      "key": "10-086",
      "title": "回到校门",
      "zh": "用遗产身份、材料、病害、修复方案、许可五问检验能否从照片组织一套调查计划。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 87,
      "key": "10-087",
      "title": "总结",
      "zh": "研究先行、以证据为依据、核实审批。先确定保护身份，再调查现状、编制方案，施工前取得所需许可并咨询专业人员。该页原文标注来自 DeepSeek。",
      "en": [],
      "extra": "",
      "img": ""
    },
    {
      "i": 10,
      "j": 88,
      "key": "10-088",
      "title": "结束页",
      "zh": "Thank you.",
      "en": [],
      "extra": "Thank you.",
      "img": ""
    }
  ],
  "N": [
    "",
    "木结构体系与抗震",
    "检测鉴定与木结构加固",
    "砌体概论与病害",
    "砌体材料与性能检测",
    "砌体修复与抗震加固",
    "西南一楼现场调查",
    "钢筋混凝土修复",
    "历史铁与钢结构",
    "历史建筑迁移",
    "建筑饰面与水刷石"
  ],
  "notes": [
    [
      "\u003cdiv class=\"table\">\u003ctable>\n\u003cthead>\n\u003ctr>\n\u003cth>看见什么\u003c/th>\n\u003cth>先提出哪两种可能\u003c/th>\n\u003cth>能区分它们的证据\u003c/th>\n\u003cth>可以怎样开口\u003c/th>\n\u003c/tr>\n\u003c/thead>\n\u003ctbody>\u003ctr>\n\u003ctd>墙上斜裂缝\u003c/td>\n\u003ctd>面内剪切、差异沉降\u003c/td>\n\u003ctd>地震与施工时间线、墙体方向、沉降观测\u003c/td>\n\u003ctd>The pattern suggests shear, but I would check the levels as well.\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>混凝土顺筋裂缝\u003c/td>\n\u003ctd>锈胀、其他受力或变形\u003c/td>\n\u003ctd>钢筋位置、保护层、碳化深度和氯盐剖面\u003c/td>\n\u003ctd>The crack follows the bar. I would investigate corrosion.\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>木柱脚变色\u003c/td>\n\u003ctd>表面潮湿、内部腐朽\u003c/td>\n\u003ctd>湿源、声波异常、局部微钻\u003c/td>\n\u003ctd>Staining alone does not establish section loss.\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>铁柱外形完整\u003c/td>\n\u003ctd>截面尚好、石墨残留掩盖损失\u003c/td>\n\u003ctd>校准测厚、有限揭露、材料鉴别\u003c/td>\n\u003ctd>The visible outline can be misleading.\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>水刷石局部空鼓\u003c/td>\n\u003ctd>层间脱黏、基层损伤或锈胀\u003c/td>\n\u003ctd>空鼓图、构造剖面、渗水与金属位置\u003c/td>\n\u003ctd>I would identify which interface has failed.\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>施工中自振频率下降\u003c/td>\n\u003ctd>质量增加、刚度降低\u003c/td>\n\u003ctd>施工日志、两向时程、环境与连接变化\u003c/td>\n\u003ctd>I would compare the readings with the construction sequence.\u003c/td>\n\u003c/tr>\n\u003c/tbody>\u003c/table>\u003c/div>\n",
      []
    ],
    [
      "\u003cp>\u003cstrong>口答顺序\u003c/strong>　价值与用途 → 现有传力 → 可见病害 → 可能机制 → 验证证据 → 方案及代价 → 复查。时间不够就保留现象、原因、验证、选择四步。\u003c/p>\n\u003cul>\n\u003cli>\u003cstrong>Inspection / assessment / monitoring\u003c/strong> 分别回答「看到了什么」「是否满足需要」「随时间怎样变化」。先看档案和现场，再制订详检计划。初勘、详检、补勘各有目的，最后出具可追溯报告。\u003c/li>\n\u003cli>\u003cstrong>Repair / strengthening\u003c/strong>　修复意在恢复或保存受损部分的性能，加固针对明确的能力缺口。两者可并用。区分承载能力、正常使用及耐久性。挠度超限与材料即将断裂是不同问题。\u003c/li>\n\u003cli>\u003cstrong>Conservation\u003c/strong>　先找有价值的原物和后加层。最小干预、可逆性、可识别性、相容性可相互制约。胶粘 FRP 薄且轻，却未必易拆。说明为何选它以及将失去什么。\u003c/li>\n\u003cli>\u003cstrong>可靠度\u003c/strong>　用 Z=R−S 表达抗力与作用效应的余量。比较 β 前要统一基准期和失效后果。历史最大荷载给出过去承受过的下界，未来劣化仍需估计。泊松模型 P=1−e^(−λT)，固定 λ 时 T 越长，至少超越一次的概率越大。\u003c/li>\n\u003cli>\u003cstrong>构件到系统\u003c/strong>　aᵤ 达标，bᵤ 可暂不处置，cᵤ 应处置，dᵤ 需立即处置。AHP 先分层、两两比较、归一并查一致性，再把楼层和构件权重相乘，按等级汇总。构件数量相同不代表风险相同。\u003c/li>\n\u003c/ul>\n",
      [
        "02-007",
        "02-022",
        "02-031",
        "02-032",
        "02-036",
        "02-041",
        "07-024"
      ]
    ],
    [
      "\u003cdiv class=\"table\">\u003ctable>\n\u003cthead>\n\u003ctr>\n\u003cth>层级\u003c/th>\n\u003cth>关键区别\u003c/th>\n\u003cth>口试要讲出的因果\u003c/th>\n\u003c/tr>\n\u003c/thead>\n\u003ctbody>\u003ctr>\n\u003ctd>体系\u003c/td>\n\u003ctd>抬梁式粗柱宽距，穿斗式细柱密排、穿枋串联\u003c/td>\n\u003ctd>先指出柱距和构架证据，才讲适用空间。干栏式关注架空，井干式关注水平原木叠置。\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>材料\u003c/td>\n\u003ctd>纵、径、弦向不同\u003c/td>\n\u003ctd>横纹受压可能局部压溃，横纹受拉易劈裂。木材试表的非洲花梨木数据不能移作所有树种的强度。\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>节点\u003c/td>\n\u003ctd>直榫、燕尾榫、斗拱\u003c/td>\n\u003ctd>直榫弯曲可见断榫、劈裂、木销弯坏。斗拱的昂如杠杆托檐，层间摩擦和滑移影响振动。\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>体系响应\u003c/td>\n\u003ctd>浮放柱脚、填充墙、生起侧脚\u003c/td>\n\u003ctd>柱脚摇摆或滑动，填墙抗侧抗扭但也可能开裂脱落。开窗改变路径，应比较同类试件。\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>诊断\u003c/td>\n\u003ctd>腐朽、虫蛀、干缩裂隙\u003c/td>\n\u003ctd>潮湿处追查水源，电阻率受离子与湿度干扰，声波可筛查，微钻只代表路径附近。\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>修复\u003c/td>\n\u003ctd>填缝、STS、FRP、后张\u003c/td>\n\u003ctd>填缝不自动恢复承载。螺钉跨缝限制扩展或分担力，包裹提供约束，后张有助整体性及复位。\u003c/td>\n\u003c/tr>\n\u003c/tbody>\u003c/table>\u003c/div>\n\u003cp>\u003cstrong>读曲线时用四句话\u003c/strong>　The horizontal axis shows displacement. The initial slope indicates stiffness. The peak shows the maximum resistance reached. The enclosed area measures the energy dissipated in one cycle. 换成 M–θ 图时读 moment、rotation 和 rotational stiffness。比较同一幅值下的循环，留意捏缩和卸载刚度。\u003c/p>\n\u003cp>\u003cstrong>单独记住\u003c/strong>　应县木塔风险是倾斜和扭转。环境振动经济无损但信噪比低，强迫振动利于识别高阶，振动台用于受控输入下的模型响应。课件中原塔实测、缩尺试验和仿唐木塔施工监测是不同证据。不要混讲。\u003c/p>\n",
      [
        "01-025",
        "01-032",
        "01-040",
        "01-050",
        "01-057",
        "01-062",
        "01-075",
        "02-018",
        "02-047",
        "02-059"
      ]
    ],
    [
      "\u003cp>\u003cstrong>平面内\u003c/strong>　手掌竖着代表墙，另一只手沿掌面推。此时重点是剪切、灰缝滑移和斜裂缝，可讨论网筋砂浆、钢筋混凝土面层、斜向 CFRP。\u003cstrong>平面外\u003c/strong>　垂直掌面推，墙面发生弯曲，顶部失去约束时可能倒出。讨论弯拉能力、楼墙锚固和侧向支点。\u003cstrong>整体性\u003c/strong>　两只手拼成 L 形，解释转角拉结、圈梁和构造柱如何把墙连起来。\u003c/p>\n\u003cdiv class=\"table\">\u003ctable>\n\u003cthead>\n\u003ctr>\n\u003cth>检测对象\u003c/th>\n\u003cth>手段\u003c/th>\n\u003cth>它回答什么\u003c/th>\n\u003cth>限制\u003c/th>\n\u003c/tr>\n\u003c/thead>\n\u003ctbody>\u003ctr>\n\u003ctd>砖单体\u003c/td>\n\u003ctd>回弹与取样抗压\u003c/td>\n\u003ctd>表面指标能否代表单砖强度\u003c/td>\n\u003ctd>历史砖须标定\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>砂浆\u003c/td>\n\u003ctd>贯入\u003c/td>\n\u003ctd>局部阻力推算强度\u003c/td>\n\u003ctd>灰缝宽度、含水率、位置影响结果\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>砌体\u003c/td>\n\u003ctd>原位轴压或扁顶法\u003c/td>\n\u003ctd>组合体受压表现\u003c/td>\n\u003ctd>装置、位置与边界条件要说明\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>灰缝\u003c/td>\n\u003ctd>单剪、双剪\u003c/td>\n\u003ctd>沿灰缝滑移抗力\u003c/td>\n\u003ctd>局部结果不能直接当整墙抗力\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>墙片\u003c/td>\n\u003ctd>对角压缩\u003c/td>\n\u003ctd>斜裂破坏与等效抗剪\u003c/td>\n\u003ctd>试件与换算模型限制\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>黏结\u003c/td>\n\u003ctd>扳手、侧向自平衡加载\u003c/td>\n\u003ctd>灰缝法向弯拉\u003c/td>\n\u003ctd>力臂、实际破坏位置、约束\u003c/td>\n\u003c/tr>\n\u003c/tbody>\u003c/table>\u003c/div>\n\u003cp>\u003cstrong>两组证据\u003c/strong>　青砖回弹8.35、实验室6.1 MPa，偏高约37%。青砖墙原位受压0.95 MPa，和青砖短柱0.986 MPa接近。第一组说单砖，第二组说组合砌体，不能混算。空斗墙更高瘦时，课件试件承载下降、极限位移上升，破坏从剪切趋向弯曲。洞口增高还削弱耗能。\u003c/p>\n\u003cp>\u003cstrong>西南一楼现场口述路线\u003c/strong>　从底向上数八项。加宽条基→洞口角钢→构造柱纵筋应变测点→木楼盖钢拉索→局部换混凝土叠合板→独立砖墙包角钢→网筋砂浆面层→转角外加构造柱。测点用于取得证据，其余措施的有效性仍要看连接与基底。老师的三道报告问题集中在 Q17–19。\u003c/p>\n",
      [
        "04-003",
        "04-007",
        "04-008",
        "04-009",
        "05-010",
        "05-013",
        "05-017",
        "06-002",
        "06-009"
      ]
    ],
    [
      "\u003col>\n\u003cli>\u003cstrong>识别体系\u003c/strong>　板→梁→柱或墙→基础。无梁楼盖直接传到柱，板柱区查冲切。历史光圆钢筋的黏结锚固、预制接头和预应力构造要分别查。\u003c/li>\n\u003cli>\u003cstrong>锈蚀链条\u003c/strong>　高碱使钢筋钝化。碳化降低 pH，氯盐可局部破坏钝化膜。水氧维持腐蚀，锈胀导致开裂剥落，钢筋损失还影响承载和黏结。酚酞不是测锈蚀速率的工具。\u003c/li>\n\u003cli>\u003cstrong>证据组合\u003c/strong>　保护层测定配合碳化深度、氯盐剖面。回弹看表层，超声看均匀性与间断，选择性钻芯校准。荷载试验须有具体问题、分级、监测和停止条件。\u003c/li>\n\u003cli>\u003cstrong>修复选择\u003c/strong>　稳定的表面裂缝可讨论封闭；持续位移先找原因。锈蚀可考虑局修处理钢筋、表面防护、再碱化、除氯或阴极保护，选择须对应机制。\u003c/li>\n\u003cli>\u003cstrong>FRP\u003c/strong>　EBR 在表面粘贴，NSM 在保护层开槽嵌贴。前者查端部剥离，后者先核实可用保护层和原钢筋位置。两者都要核查基材、锚固、改变后的破坏模式、火与温湿度。10.1 MPa 梁例中剥落、纤维部分断裂、保护层分离和压碎都出现过。持续荷载还要看挠度和钢筋应力。\u003c/li>\n\u003c/ol>\n",
      [
        "07-015",
        "07-022",
        "07-025",
        "07-031",
        "07-033",
        "07-039",
        "07-040"
      ]
    ],
    [
      "\u003cdiv class=\"table\">\u003ctable>\n\u003cthead>\n\u003ctr>\n\u003cth>材料\u003c/th>\n\u003cth>线索与常用位置\u003c/th>\n\u003cth>可能控制的薄弱点\u003c/th>\n\u003c/tr>\n\u003c/thead>\n\u003ctbody>\u003ctr>\n\u003ctd>Cast iron 铸铁\u003c/td>\n\u003ctd>合模线、整体铸出的端部，柱与拱\u003c/td>\n\u003ctd>拉伸延性低，局部拉力、冲击、热梯度\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>Wrought iron 熟铁\u003c/td>\n\u003ctd>锤痕、锻焊、拉杆、拼合梁\u003c/td>\n\u003ctd>夹层或层状组织、隐蔽端、连接分担\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>Early steel 早期钢\u003c/td>\n\u003ctd>轧制型材、后期框架与桁架\u003c/td>\n\u003ctd>牌号及可焊性不确定，须验证\u003c/td>\n\u003c/tr>\n\u003c/tbody>\u003c/table>\u003c/div>\n\u003cul>\n\u003cli>现场线索 → 成分与金相 → 必要时力学试验。不同材料可在同一节点相遇。渗透查表面开口，磁粉限铁磁材料，超声可测厚和查内部反射。\u003c/li>\n\u003cli>电偶腐蚀需异种金属电接触和电解质。铁在阳极溶解。板缝滞水、盐分、砌体包埋端是重点。石墨残留可能掩盖截面损失。先恢复排水、量余厚，再选防护。\u003c/li>\n\u003cli>冷修时追问力从哪来、跨过哪里、传到哪去。盖板和金属缝合依靠机械咬合，粘贴纤维依靠界面。临时支撑与分步替换决定施工稳定。\u003c/li>\n\u003cli>防护顺序为辨别旧漆及风险→试清洁→验清洁度和粗糙度→底漆、中间层、面漆→湿膜干膜检查和维护。转锈剂不补回截面。\u003c/li>\n\u003cli>\u003cstrong>Corona 桥\u003c/strong>　船撞情境下关注铸铁脆断。四点弯曲看弯曲行为，夏比看冲击吸能，数值模型依赖质量、速度、接触、边界和黏结。AFRP 现场固化和后续界面复查把试件研究接到桥上。\u003c/li>\n\u003c/ul>\n",
      [
        "08-023",
        "08-025",
        "08-033",
        "08-039",
        "08-049",
        "08-057",
        "08-063",
        "08-064"
      ]
    ],
    [
      "\u003cp>\u003cstrong>竖向\u003c/strong>　原墙柱 → 托换平台 → 滚轴或滑动支承 → 轨道及托梁 → 沿线地基 → 新基础。\u003cstrong>水平\u003c/strong>　反力架 → 千斤顶或钢绞线 → 平台 → 上部结构。先查原址、沿线和新址基础及既有裂缝、沉降、倾斜，移动时控制不同步和变形，最后核查落位与连接。\u003c/p>\n\u003cul>\n\u003cli>滚动阻力小但滚轴可能压变形，滑动稳但摩擦大，轮式利于长距离。顶推的反力架在后，牵拉在前。转向时角位移相同，各点路程随半径变化。\u003c/li>\n\u003cli>F=kfG。G 是重量，单位用 kN。k 计入直径、压力和平整度，课件范围1.5–2.0。实验室 f 约0.015–0.03，现场约0.036–0.08。启动比运行高约25%与润滑减阻约25%是两个不同描述，不能在未核清基准时叠加。\u003c/li>\n\u003cli>上海音乐厅先升1.7 m、东南移约66.46 m、再升1.68 m后落位。玉佛寺北移30.66 m、升1.05 m。厦门客运站转90°，远端路径达288 m，使用532台千斤顶。\u003c/li>\n\u003c/ul>\n",
      [
        "09-007",
        "09-027",
        "09-029",
        "09-056",
        "09-059",
        "09-064",
        "09-068",
        "09-069"
      ]
    ],
    [
      "\u003cul>\n\u003cli>木饰面、土灰抹面、石材、清水砖、混凝土肌理和历史涂层都能承载信息。平遥内侧土面换砖会丢失历史价值。后加层也可能记录重要事件。石材可按成因分火成、沉积、变质，或按成分讨论硅酸盐与碳酸盐。\u003c/li>\n\u003cli>水刷石在初凝前洗去表层浆体以露出骨料。典型次序为基层上找平、清浆黏结、面层。大连早期单层石涂和上海多层做法有别。配方、层次、工具痕迹和色彩能帮助断代。\u003c/li>\n\u003cli>典型问题是污渍、生物附着、开裂、脱层和胶凝料流失。先记录与测绘，治理进水，试清洁并保留有价值的古锈。空鼓可讨论锚固与注浆，缺失处做匹配样板，避免整面覆盖。\u003c/li>\n\u003cli>\u003cstrong>领事馆案例\u003c/strong>　特定提案排除压力水洗，选择蒸汽与改性敷贴。配方按重量试配50%白水泥、40%普通硅酸盐水泥、10%高钙熟石灰，另配花岗岩和替代深棕玻璃的电气石。试配本身可能偏强，不能只追求颜色一致。\u003c/li>\n\u003cli>\u003cstrong>校门五问\u003c/strong>　先查身份，辨材料，绘病害，写方法与验收要求，核实许可。仅凭照片不确定材料和法定身份，可以说 \u003cem>I would need documentary evidence and a closer inspection before confirming that.\u003c/em>\u003c/li>\n\u003c/ul>\n",
      [
        "10-008",
        "10-043",
        "10-045",
        "10-057",
        "10-074",
        "10-081",
        "10-082",
        "10-086"
      ]
    ],
    [
      "\u003cdiv class=\"table\">\u003ctable>\n\u003cthead>\n\u003ctr>\n\u003cth>出处\u003c/th>\n\u003cth>复习处理\u003c/th>\n\u003c/tr>\n\u003c/thead>\n\u003ctbody>\u003ctr>\n\u003ctd>01 p.50\u003c/td>\n\u003ctd>初始刚度 k 的单位为 kN/mm，读力增量除以位移增量。表中倒置的比值疑为笔误。\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>02 pp.31–32\u003c/td>\n\u003ctd>bᵤ 与 cᵤ 不等式重复。按下页表6区分未调整和括号内调整分界，避免把两套数字拼在一起。\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>04 pp.6–7\u003c/td>\n\u003ctd>“红砖比青砖高40%”与所列均值不完全吻合。另一句“回弹比室内高37%–40%”指同一种砖跨方法比较。\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>09 pp.6–7\u003c/td>\n\u003ctd>音乐厅水平距离一页写66.46，一页写66.4。口述用 about sixty-six and a half metres。\u003c/td>\n\u003c/tr>\n\u003ctr>\n\u003ctd>10 p.20\u003c/td>\n\u003ctd>雷士德奠基石的中英文岩性不一致。可说 the captions disagree, so I would verify the stone type。\u003c/td>\n\u003c/tr>\n\u003c/tbody>\u003c/table>\u003c/div>\n\u003cp>以上是课程复习材料。课件年代、数值和标准版本按讲义语境理解，案例参数用于解释思路，不能直接用于现场设计。\u003c/p>\n",
      []
    ]
  ],
  "vocab": [
    [
      [
        "解释机理",
        "The main mechanism is …",
        "用 because 接原因，再用 This can lead to … 接后果。"
      ],
      [
        "比较方案",
        "Both methods aim to … The main difference is how they transfer force.",
        "各给一个适用条件，最后给选择。"
      ],
      [
        "看图",
        "I can see … near … This is consistent with …",
        "补一句 I would check … before confirming the cause."
      ],
      [
        "评估试验",
        "In this series, the specimens showed …",
        "说试件、单位、比较对象，再说局限。"
      ],
      [
        "提出修复",
        "My first priority would be to …",
        "接 This would help … 和 I would verify it by …"
      ],
      [
        "问得太宽",
        "May I focus on the wall–floor connection first?",
        "缩小范围后马上回答。"
      ],
      [
        "没听清",
        "Could you repeat the last part of the question, please?",
        "只请对方重复没听清的部分。"
      ],
      [
        "区分两种理解",
        "Do you mean the strength of the brick or the strength of the wall?",
        "确认对象后再给数据。"
      ],
      [
        "记不准数字",
        "I don’t recall the exact figure, but the measured trend was …",
        "不要编数，说明方向和原因。"
      ],
      [
        "修正自己",
        "Let me correct that. I was referring to stiffness, not strength.",
        "紧接正确说法，别停在道歉上。"
      ]
    ],
    [
      [
        "历史原物",
        "historic fabric",
        "retain sound historic fabric"
      ],
      [
        "真实性、相容性",
        "authenticity, compatibility",
        "preserve authenticity and check compatibility"
      ],
      [
        "最小干预、可逆性",
        "minimum intervention, reversibility",
        "consider the reversibility of the repair"
      ],
      [
        "传力路径",
        "load path",
        "trace the load path to the foundation"
      ],
      [
        "承载力、需求",
        "load-bearing capacity, demand",
        "compare capacity with demand"
      ],
      [
        "刚度、强度、延性",
        "stiffness, strength, ductility",
        "distinguish initial stiffness from peak strength"
      ],
      [
        "挠度、层间位移",
        "deflection, inter-storey drift",
        "monitor long-term deflection"
      ],
      [
        "抗力、荷载效应",
        "resistance, load effect",
        "compare resistance with the load effect"
      ],
      [
        "差异沉降、倾斜",
        "differential settlement, tilt",
        "check for differential settlement"
      ],
      [
        "榫卯、榫头、卯眼",
        "mortise-and-tenon joint, tenon, mortise",
        "inspect the tenon for splitting"
      ],
      [
        "斗拱、檩条",
        "dougong bracket set, purlin",
        "support the eave purlin"
      ],
      [
        "顺纹、横纹",
        "parallel to the grain, perpendicular to the grain",
        "crushing perpendicular to the grain"
      ],
      [
        "腐朽、虫害",
        "decay, insect attack",
        "locate concealed decay"
      ],
      [
        "自攻螺钉",
        "self-tapping screw",
        "bridge a split with screws"
      ],
      [
        "滞回、捏缩",
        "hysteresis, pinching",
        "a pinched hysteresis loop"
      ],
      [
        "自振频率、阻尼比",
        "natural frequency, damping ratio",
        "identify the first natural frequency"
      ],
      [
        "无筋砌体、空斗墙",
        "unreinforced masonry, rowlock cavity wall",
        "test a masonry wall panel"
      ],
      [
        "灰缝、水平灰缝",
        "mortar joint, bed joint",
        "sliding along a bed joint"
      ],
      [
        "面内剪切、面外弯曲",
        "in-plane shear, out-of-plane bending",
        "fail in out-of-plane bending"
      ],
      [
        "构造柱、圈梁、拉杆",
        "tie column, ring beam, tie rod",
        "tie the walls together"
      ],
      [
        "楼盖水平传力作用",
        "diaphragm action",
        "improve diaphragm action"
      ],
      [
        "泛盐、灌浆、勾缝",
        "efflorescence, grouting, repointing",
        "reduce salt deposits and repoint open joints"
      ],
      [
        "钢筋保护层、冲切",
        "concrete cover, punching shear",
        "check punching shear at the column"
      ],
      [
        "钝化、碳化、氯盐侵入",
        "passivation, carbonation, chloride ingress",
        "disrupt the passive film"
      ],
      [
        "剥落、脱层、脱黏",
        "spalling, delamination, debonding",
        "distinguish cover spalling from interface debonding"
      ],
      [
        "基材、锚固",
        "substrate, anchorage",
        "verify substrate integrity and end anchorage"
      ],
      [
        "铸铁、熟铁、钢",
        "cast iron, wrought iron, steel",
        "identify a mixed iron and steel frame"
      ],
      [
        "铆钉、金属缝合",
        "rivet, metal stitching",
        "transfer force through rivets"
      ],
      [
        "电偶腐蚀、牺牲阳极",
        "galvanic corrosion, sacrificial anode",
        "maintain electrical continuity"
      ],
      [
        "底漆、中间层、面漆",
        "primer, intermediate coat, finish coat",
        "check the dry film thickness"
      ],
      [
        "整体迁移、托换",
        "whole-building relocation, underpinning",
        "transfer loads onto temporary supports"
      ],
      [
        "滚轴、千斤顶、反力架",
        "roller, hydraulic jack, reaction bracket",
        "push against a reaction bracket"
      ],
      [
        "抹灰、外墙抹灰、装饰灰塑",
        "plaster, render, stucco",
        "retain the original render"
      ],
      [
        "水刷石、露骨料",
        "Shanghai plaster, exposed aggregate",
        "wash off the surface paste before initial set"
      ],
      [
        "敷贴、古锈、空鼓",
        "poultice, patina, hollow-sounding area",
        "apply a poultice and retain the patina"
      ],
      [
        "病害测绘、试样板",
        "condition mapping, trial panel",
        "assess the repair on a trial panel"
      ]
    ],
    [
      [
        "RC / URM",
        "reinforced concrete / unreinforced masonry",
        "第一次说全称，之后可读字母。"
      ],
      [
        "FRP",
        "fibre-reinforced polymer",
        "CFRP、GFRP、AFRP、BFRP 首字母分别指 carbon、glass、aramid、basalt。"
      ],
      [
        "EBR / NSM",
        "externally bonded reinforcement / near-surface mounted",
        "外贴、近表面嵌贴。"
      ],
      [
        "NDT / UPV",
        "non-destructive testing / ultrasonic pulse velocity",
        "前者是类别，后者是方法。"
      ],
      [
        "AHP / STS",
        "analytic hierarchy process / self-tapping screws",
        "层次分析法、自攻螺钉。"
      ],
      [
        "NHL / SPMT",
        "natural hydraulic lime / self-propelled modular transporter",
        "天然水硬石灰、自行式模块运输车。"
      ],
      [
        "masonry / mortar",
        "MAY-suhn-ree / MOR-ter",
        "砌体和砂浆，重音都在前。"
      ],
      [
        "wrought / iron",
        "rawt / EYE-ern",
        "wrought 中的 w 不发音。"
      ],
      [
        "shear / seismic",
        "sheer / SIZE-mik",
        "剪切、地震的。"
      ],
      [
        "corrosion / deterioration",
        "kuh-ROH-zhuhn / dih-teer-ee-uh-RAY-shuhn",
        "锈蚀、劣化。"
      ],
      [
        "0.64 Hz / 10.1 MPa",
        "zero point six four hertz / ten point one megapascals",
        "小数点后逐位读。"
      ],
      [
        "600 kN / 90°",
        "six hundred kilonewtons / ninety degrees",
        "力和角度。"
      ],
      [
        "1∶5 / 25%",
        "a one-fifth scale model / twenty-five percent",
        "区分 increased by 和 recovered to。"
      ],
      [
        "F = kfG",
        "F equals k times f times G",
        "先说明每个符号，再报数值和单位。"
      ]
    ]
  ],
  "more": [
    "\u003cp>\u003cstrong>示范如何扩展同一个答案\u003c/strong>\u003c/p>\n\u003cul>\n\u003cli>10 秒　\u003cem>I would check whether the floor is still tied to the wall. Poor restraint can allow the wall to fall outwards.\u003c/em>\u003c/li>\n\u003cli>30 秒加上　\u003cem>During shaking, the floor should transfer horizontal forces and restrain the wall. I would inspect the anchors, bearing length and any signs of sliding. If those details are weak, local wall repair alone may leave the original failure mechanism in place.\u003c/em>\u003c/li>\n\u003cli>60 秒再加　\u003cem>At Southwest Dormitory No. 1, the examples include steel cables in a timber floor and a replacement concrete slab. They change the way the floor works. Before selecting either option, I would check the additional mass, the condition of the receiving walls and the actual connection detail. I would then inspect the completed anchors and record a baseline for later monitoring.\u003c/em>\u003c/li>\n\u003c/ul>\n",
    "\u003col>\n\u003cli>用 1 分钟不看稿解释 repair 和 strengthening，各举一例。\u003c/li>\n\u003cli>用 2 分钟画墙与楼板，分别解释面内、面外、连接问题。\u003c/li>\n\u003cli>用 2 分钟任选一张原图，先只描述可见现象，再说两个假设和验证方法。\u003c/li>\n\u003cli>用 2 分钟请同学连续追问 \u003cem>Why? What evidence do you have? What could go wrong?\u003c/em>\u003c/li>\n\u003cli>用 1 分钟把卡住的一题重答一遍，去掉多余开场，保留一个实例和一句局限。\u003c/li>\n\u003c/ol>\n"
  ]
};
