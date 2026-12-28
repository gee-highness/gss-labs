// Lessons and exam-style questions for the deeper biology labs. All written fresh for Genome Lab, not past papers.
(function () {
  const L = window.GL_LESSONS, N = window.GL_NSC;
  // the first choice given is the right one; it is moved in a repeatable way so it cannot be guessed
  let turn = 0; const mix = o => { const right = o[0], rest = o.slice(1), a = (turn++ * 3 + 2) % o.length; rest.splice(a, 0, right); return { o: rest, a }; };
  const MC = (q, o, why) => ({ t: 'mc', q, ...mix(o), m: 1, g: [why] });
  const T = (q, ans) => ({ t: 'term', q, g: [ans], m: 1 });
  const W = (q, g, m) => ({ t: 'w', q, g, m: m || g.length });
  const ex = (id, grade, topic, title, intro, parts) => N.push({ id, grade, topic, title, intro, parts });
  // lesson: quiz items are [question, right, wrong, wrong, wrong, why]; written is [question, model, points]
  const lesson = (id, lab, title, tags, steps, quiz, written) => L.push({ id, title, min: 15, lab, tags, steps,
    qs: quiz.map(x => ({ q: x[0], ...mix(x.slice(1, 5)), why: x[5] })).concat({ q: written[0], t: 'short', model: written[1], points: written[2] }) });

  lesson('digestion', 'digestion', WORDS['genome.2279'], { EGCSE: '6.3', IGCSE: '7', CAPS: WORDS['genome.2280'] },
    [WORDS['genome.2281'], WORDS['genome.2282'], WORDS['genome.2283']],
    [[WORDS['genome.2284'], 'maltase', 'pepsin', 'lipase', 'trypsin', WORDS['genome.2285']], [WORDS['genome.2286'], 'liver', WORDS['genome.2287'], 'pancreas', 'stomach', WORDS['genome.2288']]],
    [WORDS['genome.2289'], WORDS['genome.2290'], [WORDS['genome.2291'], WORDS['genome.2292'], WORDS['genome.2293']]]);

  ex('dg-9', '9', 'Digestion', WORDS['genome.2294'], WORDS['genome.2295'], [
    T(WORDS['genome.2296'], 'Peristalsis'),
    W(WORDS['genome.2297'], [WORDS['genome.2298'], WORDS['genome.2299']]),
    MC(WORDS['genome.2300'], ['oesophagus', 'trachea', 'colon', 'ureter'], WORDS['genome.2301'])]);
  ex('dg-11', '11', WORDS['genome.1788'], WORDS['genome.2302'], WORDS['genome.2303'], [
    W(WORDS['genome.2304'], [WORDS['genome.2305'], WORDS['genome.2306']]),
    T(WORDS['genome.2307'], WORDS['genome.2308']),
    W(WORDS['genome.2309'], [WORDS['genome.2310'], WORDS['genome.2311'], WORDS['genome.2312']], 2)]);
  ex('dg-eg', '45', WORDS['genome.2313'], WORDS['genome.2314'], WORDS['genome.2315'], [
    W(WORDS['genome.2316'], ['tube A', WORDS['genome.2317']], 2),
    T(WORDS['genome.2318'], 'Trypsin'),
    MC(WORDS['genome.2319'], ['enamel', 'dentine', 'pulp', 'gum'], WORDS['genome.2320'])]);
  ex('dg-ig', 'ig', WORDS['genome.2321'], WORDS['genome.2322'], WORDS['genome.2323'], [
    W(WORDS['genome.2324'], [WORDS['genome.2325'], WORDS['genome.2326'], WORDS['genome.2327']], 2),
    W(WORDS['genome.2328'], [WORDS['genome.2329'], WORDS['genome.2330'], WORDS['genome.1794'], WORDS['genome.1795']], 2),
    MC(WORDS['genome.2331'], [WORDS['genome.312'], 'stomach', 'colon', 'oesophagus'], WORDS['genome.2332'])]);

  lesson('nutritionhealth', 'diet', WORDS['genome.2333'], { EGCSE: '6.3', CAPS: WORDS['genome.2334'] },
    [WORDS['genome.2335'], WORDS['genome.2336'], WORDS['genome.2337']],
    [[WORDS['genome.2338'], 'goitre', 'scurvy', 'rickets', 'anaemia', WORDS['genome.2339']], [WORDS['genome.2340'], 'vegan', 'vegetarian', 'kosher', 'halaal', WORDS['genome.2341']]],
    [WORDS['genome.2342'], WORDS['genome.2343'], [WORDS['genome.2344'], WORDS['genome.2345'], WORDS['genome.2346']]]);
  ex('nh-11', '11', WORDS['genome.1788'], WORDS['genome.2347'], WORDS['genome.2348'], [
    W(WORDS['genome.2349'], ['A: marasmus', 'B: kwashiorkor']),
    W(WORDS['genome.2350'], [WORDS['genome.2351'], WORDS['genome.2352']]),
    W(WORDS['genome.2353'], ['80 ÷ (1.60 × 1.60)', '= 31.25'])]);
  ex('nh-eg', '45', WORDS['genome.2313'], WORDS['genome.2354'], WORDS['genome.2355'], [
    MC(WORDS['genome.2356'], [WORDS['genome.2357'], 'vitamin C', 'iodine', 'iron'], WORDS['genome.2358']),
    W(WORDS['genome.2359'], [WORDS['genome.2360'], WORDS['genome.2361']]),
    W(WORDS['genome.2362'], [WORDS['genome.2363'], WORDS['genome.2364'], WORDS['genome.2365']], 2)]);
  ex('nh-11b', '11', WORDS['genome.1788'], WORDS['genome.2366'], WORDS['genome.2367'], [
    W(WORDS['genome.2368'], [WORDS['genome.2369'], WORDS['genome.2370']]),
    W(WORDS['genome.2371'], [WORDS['genome.2372'], WORDS['genome.2373']])]);
  ex('nh-6', '6', WORDS['genome.2374'], WORDS['genome.2375'], WORDS['genome.2376'], [
    MC(WORDS['genome.2377'], [WORDS['genome.2378'], WORDS['genome.2379'], WORDS['genome.2380'], WORDS['genome.2381']], WORDS['genome.2382']),
    W(WORDS['genome.2383'], [WORDS['genome.2384'], WORDS['genome.2385']])]);
  lesson('heartdeep', 'heart', WORDS['genome.2386'], { EGCSE: '7.2', IGCSE: '9', CAPS: WORDS['genome.2387'] },
    [WORDS['genome.2388'], WORDS['genome.2389'], WORDS['genome.2390']],
    [[WORDS['genome.2391'], 'bicuspid', 'tricuspid', 'semilunar', 'pulmonary', WORDS['genome.2392']], [WORDS['genome.2393'], WORDS['genome.2394'], WORDS['genome.2395'], 'aorta', 'septum', WORDS['genome.2396']]],
    [WORDS['genome.2397'], WORDS['genome.2398'], ['platelets', WORDS['genome.2399'], WORDS['genome.2400']]]);
  ex('hd-10', '10', WORDS['genome.1739'], WORDS['genome.2401'], WORDS['genome.2402'], [
    W(WORDS['genome.2403'], [WORDS['genome.2404'], WORDS['genome.2405']]),
    W(WORDS['genome.2406'], ['75 × 70 = 5250 mL', '5.25 L']),
    W(WORDS['genome.2407'], [WORDS['genome.2408'], WORDS['genome.2409'], WORDS['genome.2410']], 2)]);
  ex('hd-ig', 'ig', WORDS['genome.2411'], WORDS['genome.2412'], WORDS['genome.2413'], [
    W(WORDS['genome.2414'], [WORDS['genome.2415'], WORDS['genome.2416']]),
    MC(WORDS['genome.2417'], [WORDS['genome.2418'], WORDS['genome.2419'], WORDS['genome.2420'], WORDS['genome.2421']], WORDS['genome.2422']),
    W(WORDS['genome.2423'], ['smoking', WORDS['genome.2424'], WORDS['genome.2425'], 'stress', 'obesity', WORDS['genome.2426']], 2)]);
  ex('hd-eg', '45', WORDS['genome.2427'], WORDS['genome.2428'], WORDS['genome.2429'], [
    W(WORDS['genome.2430'], [WORDS['genome.2431'], WORDS['genome.2432']]),
    T(WORDS['genome.2433'], 'Phagocytes'),
    W(WORDS['genome.2434'], [WORDS['genome.2435'], WORDS['genome.2436']])]);
  lesson('immunitydeep', 'immunity', WORDS['genome.2437'], { EGCSE: '7.2', IGCSE: '10', CAPS: WORDS['genome.2438'] },
    [WORDS['genome.2439'], WORDS['genome.2440'], WORDS['genome.2441']],
    [[WORDS['genome.2442'], WORDS['genome.2443'], WORDS['genome.2444'], WORDS['genome.2445'], WORDS['genome.2446'], WORDS['genome.2447']], [WORDS['genome.2448'], WORDS['genome.2449'], 'a vaccine', WORDS['genome.2450'], WORDS['genome.2451'], WORDS['genome.2452']]],
    [WORDS['genome.2453'], WORDS['genome.2454'], [WORDS['genome.646'], 'faster', WORDS['genome.2455']]]);
  ex('im-ig', 'ig', WORDS['genome.2456'], 'Cholera', WORDS['genome.2457'], [
    W(WORDS['genome.2458'], [WORDS['genome.2459'], WORDS['genome.2460'], WORDS['genome.2461']], 3),
    W(WORDS['genome.2462'], [WORDS['genome.2463'], WORDS['genome.2464']]),
    T(WORDS['genome.2465'], WORDS['genome.2466'])]);
  ex('im-11', '11', 'Micro-organisms', WORDS['genome.2467'], WORDS['genome.2468'], [
    W(WORDS['genome.2469'], [WORDS['genome.2470'], WORDS['genome.2471']]),
    W(WORDS['genome.2472'], [WORDS['genome.2473'], 'cheese', 'bread', WORDS['genome.2474']], 2),
    W(WORDS['genome.2475'], ['6 doublings', '64'])]);
  ex('im-8', '8', 'Micro-organisms', WORDS['genome.2476'], WORDS['genome.2477'], [
    MC(WORDS['genome.2478'], [WORDS['genome.2479'], WORDS['genome.2480'], WORDS['genome.2481'], WORDS['genome.2482']], WORDS['genome.2483']),
    W(WORDS['genome.2484'], ['skin', 'mucus', WORDS['genome.2485'], WORDS['genome.809']], 2)]);
  ex('im-eg', '45', WORDS['genome.2427'], WORDS['genome.2486'], WORDS['genome.2487'], [
    W(WORDS['genome.2488'], [WORDS['genome.2489'], WORDS['genome.2490']]),
    W(WORDS['genome.2491'], [WORDS['genome.2492'], WORDS['genome.2493']])]);
  lesson('breathing', 'respiration', WORDS['genome.2494'], { EGCSE: '9.0', IGCSE: '11', CAPS: WORDS['genome.499'] },
    [WORDS['genome.2495'], WORDS['genome.2496'], WORDS['genome.2497']],
    [[WORDS['genome.2498'], 'falls', 'rises', WORDS['genome.2499'], 'doubles', WORDS['genome.2500']], [WORDS['genome.2501'], WORDS['genome.1802'], 'oxygen', 'nitrogen', 'water', WORDS['genome.2502']]],
    [WORDS['genome.2503'], WORDS['genome.2504'], [WORDS['genome.2505'], WORDS['genome.2506'], WORDS['genome.2507']]]);
  ex('br-ig', 'ig', WORDS['genome.2508'], WORDS['genome.2509'], WORDS['genome.2510'], [
    W(WORDS['genome.2511'], [WORDS['genome.2512'], WORDS['genome.2513']]),
    W(WORDS['genome.2514'], [WORDS['genome.2515'], WORDS['genome.2516']]),
    T(WORDS['genome.2517'], WORDS['genome.2518'])]);
  ex('br-11', '11', WORDS['genome.1806'], WORDS['genome.2519'], WORDS['genome.2520'], [
    W(WORDS['genome.2521'], ['1 cm: 6 : 1', '3 cm: 2 : 1']),
    W(WORDS['genome.2522'], [WORDS['genome.2523'], WORDS['genome.2524']]),
    W(WORDS['genome.2525'], ['emphysema', WORDS['genome.2526'], WORDS['genome.2527']], 2)]);
  ex('br-11r', '11', 'Respiration', WORDS['genome.1796'], WORDS['genome.2528'], [
    T(WORDS['genome.2529'], 'Glycolysis'),
    T(WORDS['genome.2530'], WORDS['genome.2531']),
    W(WORDS['genome.2532'], [WORDS['genome.2533'], WORDS['genome.2534']])]);
  ex('br-eg', '45', WORDS['genome.879'], WORDS['genome.2535'], WORDS['genome.2536'], [
    W(WORDS['genome.2537'], [WORDS['genome.2538'], WORDS['genome.2539']]),
    MC(WORDS['genome.2540'], ['yellow', 'purple', 'blue-black', 'white'], WORDS['genome.2541']),
    W(WORDS['genome.2542'], [WORDS['genome.2543'], WORDS['genome.2544']])]);
  ex('br-8', '8', WORDS['genome.2545'], WORDS['genome.2546'], WORDS['genome.2547'], [
    MC(WORDS['genome.2548'], [WORDS['genome.2549'], WORDS['genome.2550'], WORDS['genome.2551'], 'nothing'], WORDS['genome.2552']),
    T(WORDS['genome.2553'], WORDS['genome.884'])]);
  lesson('kidneydeep', 'kidney', WORDS['genome.2554'], { EGCSE: '10', IGCSE: '13', CAPS: WORDS['genome.758'] },
    [WORDS['genome.2555'], WORDS['genome.2556'], WORDS['genome.2557']],
    [[WORDS['genome.2558'], WORDS['genome.2559'], 'glucose', 'urea', 'water', WORDS['genome.2560']], [WORDS['genome.2561'], WORDS['genome.2562'], WORDS['genome.2563'], WORDS['genome.2564'], WORDS['genome.2565'], WORDS['genome.2566']]],
    [WORDS['genome.2567'], WORDS['genome.2568'], ['filtered', WORDS['genome.2569'], WORDS['genome.2570']]]);
  ex('kd-11', '11', 'Excretion', 'A nephron', WORDS['genome.2571'], [
    W(WORDS['genome.2572'], [WORDS['genome.2573'], WORDS['genome.2574']]),
    W(WORDS['genome.2575'], ['180 L filtered', '99.2%']),
    W(WORDS['genome.2576'], [WORDS['genome.2426'], 'diabetes', WORDS['genome.2577'], WORDS['genome.2578'], 'bilharzia'], 2)]);
  ex('kd-ig', 'ig', WORDS['genome.2579'], 'Urea', WORDS['genome.2580'], [
    T(WORDS['genome.2581'], 'Liver'),
    W(WORDS['genome.2582'], [WORDS['genome.2583'], WORDS['genome.2584']]),
    W(WORDS['genome.2585'], [WORDS['genome.2586'], WORDS['genome.2587']])]);
  ex('kd-eg', '45', 'Excretion', WORDS['genome.2588'], WORDS['genome.2589'], [
    W(WORDS['genome.2590'], [WORDS['genome.333'], WORDS['genome.2591']]),
    MC(WORDS['genome.2592'], [WORDS['genome.2593'], WORDS['genome.2594'], 'ureter', 'hilum'], WORDS['genome.2595']),
    W(WORDS['genome.2596'], [WORDS['genome.2597'], WORDS['genome.2598']])]);
  lesson('nerves', 'nerves', WORDS['genome.2599'], { EGCSE: '11', IGCSE: '14', CAPS: WORDS['genome.2600'] },
    [WORDS['genome.2601'], WORDS['genome.2602'], WORDS['genome.2603']],
    [[WORDS['genome.1882'], 'cerebellum', 'cerebrum', WORDS['genome.2604'], WORDS['genome.2605'], WORDS['genome.1883']], [WORDS['genome.2606'], 'vesicles', WORDS['genome.2607'], WORDS['genome.2608'], WORDS['genome.2609'], WORDS['genome.2610']]],
    [WORDS['genome.2611'], WORDS['genome.2612'], [WORDS['genome.2613'], WORDS['genome.2614']]]);
  ex('nv-12', '12', WORDS['genome.1874'], WORDS['genome.2615'], WORDS['genome.2616'], [
    W(WORDS['genome.2617'], [WORDS['genome.338'], WORDS['genome.2618'], WORDS['genome.339']]),
    W(WORDS['genome.2619'], [WORDS['genome.2620'], WORDS['genome.2621'], WORDS['genome.2622']]),
    W(WORDS['genome.2623'], [WORDS['genome.2624'], 'meninges', WORDS['genome.2625']], 2)]);
  ex('nv-ig', 'ig', WORDS['genome.2626'], WORDS['genome.2627'], WORDS['genome.2628'], [
    W(WORDS['genome.2629'], ['√(2 × 0.20 ÷ 9.81)', '0.20 s']),
    W(WORDS['genome.2630'], ['brain', WORDS['genome.2631']]),
    MC(WORDS['genome.2632'], [WORDS['genome.2633'], WORDS['genome.2634'], WORDS['genome.2635'], WORDS['genome.2636']], WORDS['genome.2637'])]);
  ex('nv-eg', '45', WORDS['genome.2638'], 'Signals', WORDS['genome.2639'], [
    T(WORDS['genome.2640'], 'Synapse'),
    W(WORDS['genome.2641'], [WORDS['genome.2642'], WORDS['genome.2643']]),
    W(WORDS['genome.2644'], ['fast', 'automatic', WORDS['genome.2645']], 2)]);
  lesson('eyeear', 'eyeear', WORDS['genome.2646'], { EGCSE: '11', IGCSE: '14', CAPS: WORDS['genome.2647'] },
    [WORDS['genome.2648'], WORDS['genome.2649'], WORDS['genome.2650']],
    [[WORDS['genome.2651'], 'concave', 'convex', WORDS['genome.2652'], WORDS['genome.2653'], WORDS['genome.2654']], [WORDS['genome.2655'], WORDS['genome.2656'], 'cochlea', 'eardrum', 'ossicles', WORDS['genome.2657']]],
    [WORDS['genome.2658'], WORDS['genome.2659'], [WORDS['genome.1885'], WORDS['genome.2660'], WORDS['genome.2661']]]);
  ex('ey-ig', 'ig', WORDS['genome.2626'], WORDS['genome.1330'], WORDS['genome.2662'], [
    W(WORDS['genome.2663'], [WORDS['genome.2664'], WORDS['genome.2665'], WORDS['genome.2666']]),
    W(WORDS['genome.2667'], [WORDS['genome.2668'], WORDS['genome.2669']]),
    T(WORDS['genome.2670'], WORDS['genome.2671'])]);
  ex('ey-12', '12', WORDS['genome.1874'], WORDS['genome.2672'], WORDS['genome.2673'], [
    W(WORDS['genome.2674'], ['ossicles', WORDS['genome.2675'], WORDS['genome.2676']], 3),
    W(WORDS['genome.2677'], [WORDS['genome.2678'], WORDS['genome.2679']]),
    MC(WORDS['genome.2680'], ['maculae', 'cochlea', 'ossicles', 'pinna'], WORDS['genome.2681'])]);
  ex('ey-eg', '45', WORDS['genome.2638'], WORDS['genome.2682'], WORDS['genome.2683'], [
    W(WORDS['genome.2684'], [WORDS['genome.2685'], WORDS['genome.2686']]),
    W(WORDS['genome.2687'], [WORDS['genome.2688'], WORDS['genome.2689']]),
    T(WORDS['genome.2690'], 'Iris')]);
  lesson('hormonesdeep', 'control', WORDS['genome.2691'], { EGCSE: '11', IGCSE: '14, 15', CAPS: WORDS['genome.2692'] },
    [WORDS['genome.2693'], WORDS['genome.2694'], WORDS['genome.2695']],
    [[WORDS['genome.2696'], 'pituitary', 'thyroid', 'adrenal', 'pancreas', WORDS['genome.2697']], [WORDS['genome.2698'], 'narrow', 'widen', WORDS['genome.777'], 'burst', WORDS['genome.2699']]],
    [WORDS['genome.2700'], WORDS['genome.2701'], ['insulin', WORDS['genome.2702'], WORDS['genome.2703']]]);
  ex('hm-12', '12', 'Homeostasis', 'Thyroxin', WORDS['genome.2704'], [
    W(WORDS['genome.2705'], [WORDS['genome.2706'], WORDS['genome.2707'], WORDS['genome.2708']]),
    W(WORDS['genome.2709'], ['gigantism']),
    W(WORDS['genome.2710'], ['vasodilation', WORDS['genome.2711'], WORDS['genome.2712']], 2)]);
  ex('hm-ig', 'ig', '15 Drugs', 'Medicines', WORDS['genome.2713'], [
    W(WORDS['genome.2714'], [WORDS['genome.2715'], WORDS['genome.2716']]),
    W(WORDS['genome.2717'], [WORDS['genome.2718'], WORDS['genome.2719']]),
    W(WORDS['genome.2720'], [WORDS['genome.2721'], WORDS['genome.2722']])]);
  ex('hm-eg', '45', WORDS['genome.2638'], 'Diabetes', WORDS['genome.2723'], [
    W(WORDS['genome.2724'], [WORDS['genome.2725'], WORDS['genome.2726']]),
    T(WORDS['genome.2727'], WORDS['genome.2728']),
    W(WORDS['genome.2729'], [WORDS['genome.2730'], WORDS['genome.2731']])]);
  lesson('humanrepro', 'reproduction', WORDS['genome.2732'], { EGCSE: '13', IGCSE: '16', CAPS: WORDS['genome.2733'] },
    [WORDS['genome.2734'], WORDS['genome.2735'], WORDS['genome.2736']],
    [[WORDS['genome.2737'], 'LH', 'progesterone', 'testosterone', 'adrenaline', WORDS['genome.2738']], [WORDS['genome.2739'], 'condom', 'pill', 'implant', 'rhythm', WORDS['genome.2740']]],
    [WORDS['genome.2741'], WORDS['genome.2742'], [WORDS['genome.2743'], WORDS['genome.2744']]]);
  ex('rp-12', '12', WORDS['genome.1902'], WORDS['genome.2745'], WORDS['genome.2746'], [
    W(WORDS['genome.2747'], [WORDS['genome.2748'], WORDS['genome.2749']]),
    W(WORDS['genome.2750'], [WORDS['genome.2751'], WORDS['genome.2752']]),
    W(WORDS['genome.2753'], ['tail', 'mitochondria', WORDS['genome.2754']], 2)]);
  ex('rp-ig', 'ig', '16 Reproduction', 'Pregnancy', WORDS['genome.2755'], [
    W(WORDS['genome.2756'], ['oxygen', WORDS['genome.2757'], 'antibodies', 'water'], 2),
    T(WORDS['genome.2758'], WORDS['genome.2759']),
    W(WORDS['genome.2760'], [WORDS['genome.2761'], WORDS['genome.2762']])]);
  ex('rp-eg', '45', WORDS['genome.2763'], WORDS['genome.2764'], WORDS['genome.2765'], [
    W(WORDS['genome.2766'], ['hormones', WORDS['genome.2767']]),
    W(WORDS['genome.2768'], ['vasectomy', WORDS['genome.2769']]),
    W(WORDS['genome.2770'], ['pregnancy', 'birth', WORDS['genome.2771']], 2)]);
  ex('rp-9', '9', WORDS['genome.1902'], WORDS['genome.2772'], WORDS['genome.2773'], [
    T(WORDS['genome.2774'], 'Puberty'),
    W(WORDS['genome.2775'], [WORDS['genome.2776'], WORDS['genome.2777']]),
    MC(WORDS['genome.2778'], ['40 weeks', '4 weeks', '20 weeks', '80 weeks'], WORDS['genome.2779'])]);
  ex('rp-12v', '12', WORDS['genome.1920'], WORDS['genome.2780'], WORDS['genome.2781'], [
    T(WORDS['genome.2782'], 'Internal'),
    W(WORDS['genome.2783'], [WORDS['genome.2784'], WORDS['genome.2785']], 1),
    W(WORDS['genome.2786'], ['spermatogenesis', 'oogenesis'])]);
  lesson('skeletondeep', 'skeleton', WORDS['genome.2787'], { CAPS: WORDS['genome.627'] },
    [WORDS['genome.2788'], WORDS['genome.2789'], WORDS['genome.2790']],
    [[WORDS['genome.2791'], WORDS['genome.2792'], 'hinge', 'pivot', 'gliding', WORDS['genome.2793']], [WORDS['genome.2794'], WORDS['genome.2795'], 'exoskeleton', WORDS['genome.2796'], 'shell', WORDS['genome.2797']]],
    [WORDS['genome.2798'], WORDS['genome.2799'], [WORDS['genome.634'], WORDS['genome.2800']]]);
  ex('sk-10', '10', WORDS['genome.1729'], WORDS['genome.2801'], WORDS['genome.2802'], [
    W(WORDS['genome.2803'], ['20 × 32 ÷ 4', '160 N']),
    W(WORDS['genome.2804'], [WORDS['genome.2805'], WORDS['genome.2806']], 1),
    T(WORDS['genome.2807'], 'Myofibrils')]);
  ex('sk-5', '5', 'Skeletons', WORDS['genome.2808'], WORDS['genome.2809'], [
    T(WORDS['genome.2810'], WORDS['genome.2811']),
    W(WORDS['genome.2812'], [WORDS['genome.2813'], WORDS['genome.2814']], 1),
    MC(WORDS['genome.2815'], ['skull', 'ribs', 'hips', WORDS['genome.2816']], WORDS['genome.2817'])]);
  lesson('bodysystems', 'bodysystems', WORDS['genome.2818'], { CAPS: WORDS['genome.2819'] },
    [WORDS['genome.2820'], WORDS['genome.2821'], WORDS['genome.2822']],
    [[WORDS['genome.2823'], WORDS['genome.2824'], WORDS['genome.2825'], 'skeleton', WORDS['genome.2826'], WORDS['genome.2827']], [WORDS['genome.2828'], 'pancreas', 'heart', 'femur', 'bladder', WORDS['genome.2829']]],
    [WORDS['genome.2830'], WORDS['genome.2831'], [WORDS['genome.2832'], 'smoking']]);
  ex('bs-9', '9', WORDS['genome.2818'], WORDS['genome.2833'], WORDS['genome.2834'], [
    W(WORDS['genome.2835'], [WORDS['genome.2836'], WORDS['genome.2837']]),
    W(WORDS['genome.2838'], [WORDS['genome.2839'], WORDS['genome.1919']]),
    W(WORDS['genome.2840'], ['rickets', 'arthritis', 'osteoporosis'], 2)]);
  ex('bs-9b', '9', WORDS['genome.2818'], 'Health', WORDS['genome.2841'], [
    T(WORDS['genome.2842'], WORDS['genome.2843']),
    MC(WORDS['genome.2844'], [WORDS['genome.2577'], 'asthma', 'ulcer', 'deafness'], WORDS['genome.2845']),
    W(WORDS['genome.2846'], [WORDS['genome.2847'], 'stroke'], 1)]);
  lesson('enzymedeep', 'enzyme', WORDS['genome.2848'], { EGCSE: '5', IGCSE: '5, 21', CAPS: WORDS['genome.599'] },
    [WORDS['genome.2849'], WORDS['genome.2850'], WORDS['genome.2851']],
    [[WORDS['genome.2852'], WORDS['genome.2853'], WORDS['genome.2854'], WORDS['genome.2855'], WORDS['genome.2856'], WORDS['genome.2857']], [WORDS['genome.2858'], 'lipase', 'protease', 'amylase', 'lactase', WORDS['genome.2859']]],
    [WORDS['genome.2860'], WORDS['genome.2861'], [WORDS['genome.2862'], 'complementary', 'complex']]);
  ex('ez-ig', 'ig', '5 Enzymes', 'Temperature', WORDS['genome.2863'], [
    W(WORDS['genome.2864'], [WORDS['genome.2865'], WORDS['genome.2866']]),
    W(WORDS['genome.2867'], [WORDS['genome.2868'], WORDS['genome.2869']]),
    T(WORDS['genome.2870'], WORDS['genome.2871'])]);
  ex('ez-21', 'ig', WORDS['genome.2872'], WORDS['genome.2873'], WORDS['genome.2874'], [
    W(WORDS['genome.2875'], [WORDS['genome.2876'], WORDS['genome.2877']]),
    W(WORDS['genome.2878'], [WORDS['genome.2879'], WORDS['genome.2880']], 1),
    T(WORDS['genome.2881'], 'Mycoprotein')]);
  ex('ez-eg', '45', 'Enzymes', 'Washing', WORDS['genome.2882'], [
    T(WORDS['genome.2883'], 'Protein'),
    W(WORDS['genome.2884'], [WORDS['genome.2868'], WORDS['genome.2885']]),
    MC(WORDS['genome.2886'], [WORDS['genome.2887'], WORDS['genome.2888'], WORDS['genome.2889'], 'mineral'], WORDS['genome.2890'])]);
  lesson('chemdeep', 'chemlife', WORDS['genome.2891'], { EGCSE: '6.1', IGCSE: '4', CAPS: WORDS['genome.599'] },
    [WORDS['genome.2892'], WORDS['genome.2893'], WORDS['genome.2894']],
    [[WORDS['genome.2895'], 'disaccharide', 'monosaccharide', 'polysaccharide', 'protein', WORDS['genome.2896']], [WORDS['genome.2897'], 'colourless', 'purple', 'blue-black', WORDS['genome.2898'], WORDS['genome.2899']]],
    [WORDS['genome.2900'], WORDS['genome.2901'], ['ethanol', 'water', WORDS['genome.2902']]]);
  ex('ch-10', '10', WORDS['genome.598'], WORDS['genome.2903'], WORDS['genome.2904'], [
    W(WORDS['genome.2905'], [WORDS['genome.2906'], WORDS['genome.2907'], WORDS['genome.2908']]),
    W(WORDS['genome.2909'], [WORDS['genome.2910']], 1),
    W(WORDS['genome.2911'], [WORDS['genome.2912'], WORDS['genome.2913']])]);
  ex('ch-ig', 'ig', WORDS['genome.2914'], WORDS['genome.2915'], WORDS['genome.2916'], [
    MC(WORDS['genome.2917'], ['DCPIP', 'biuret', 'iodine', WORDS['genome.2918']], WORDS['genome.2919']),
    W(WORDS['genome.2920'], [WORDS['genome.2921'], WORDS['genome.2922']]),
    W(WORDS['genome.2923'], ['Benedict’s', WORDS['genome.2924']])]);
  ex('ch-eg', '45', WORDS['genome.2313'], WORDS['genome.2925'], WORDS['genome.2926'], [
    T(WORDS['genome.2927'], 'Protein'),
    W(WORDS['genome.2928'], [WORDS['genome.2929'], WORDS['genome.2930']]),
    T(WORDS['genome.2931'], 'Iodine')]);
  lesson('celldeep', 'cellbasics', WORDS['genome.2932'], { EGCSE: '3.0', IGCSE: '2', CAPS: WORDS['genome.712'] },
    [WORDS['genome.2933'], WORDS['genome.2934'], WORDS['genome.2935']],
    [[WORDS['genome.2936'], 'ribosome', 'lysosome', 'vacuole', 'centriole', WORDS['genome.2937']], [WORDS['genome.2938'], WORDS['genome.2939'], WORDS['genome.2940'], WORDS['genome.2941'], WORDS['genome.2942'], WORDS['genome.2943']]],
    [WORDS['genome.2944'], WORDS['genome.2945'], [WORDS['genome.2946'], WORDS['genome.2947']]]);
  ex('ce-10', '10', 'Cells', 'Organelles', WORDS['genome.2948'], [
    W(WORDS['genome.2949'], [WORDS['genome.2950'], WORDS['genome.2951']]),
    W(WORDS['genome.2952'], [WORDS['genome.2953'], WORDS['genome.2954'], WORDS['genome.2955']], 3),
    W(WORDS['genome.2956'], ['30 ÷ 3000 = 0.01 mm', '10 µm'])]);
  ex('ce-10m', '10', 'Mitosis', WORDS['genome.2957'], WORDS['genome.2958'], [
    T(WORDS['genome.2959'], 'Centromere'),
    W(WORDS['genome.2960'], [WORDS['genome.2961'], WORDS['genome.2962']]),
    W(WORDS['genome.2963'], [WORDS['genome.2964'], WORDS['genome.2965']])]);
  ex('ce-9', '9', 'Cells', WORDS['genome.2966'], WORDS['genome.2967'], [
    T(WORDS['genome.2968'], WORDS['genome.2969']),
    MC(WORDS['genome.2970'], ['nucleus', 'ribosome', 'vacuole', WORDS['genome.124']], WORDS['genome.2971']),
    W(WORDS['genome.2972'], [WORDS['genome.124'], 'chloroplast', WORDS['genome.724']], 2)]);
  ex('ce-eg', '45', WORDS['genome.2973'], 'Microscopes', WORDS['genome.2974'], [
    W(WORDS['genome.2975'], [WORDS['genome.2976'], WORDS['genome.2977']]),
    T(WORDS['genome.2978'], WORDS['genome.2979']),
    W(WORDS['genome.2980'], [WORDS['genome.2981'], 'respiration'])]);
  lesson('movementdeep', 'osmosis', WORDS['genome.2982'], { IGCSE: '3', CAPS: WORDS['genome.712'] },
    [WORDS['genome.2983'], WORDS['genome.2984'], WORDS['genome.2985']],
    [[WORDS['genome.2986'], 'glucose', 'starch', 'protein', WORDS['genome.2987'], WORDS['genome.2988']], [WORDS['genome.2989'], WORDS['genome.2990'], WORDS['genome.2991'], WORDS['genome.2992'], WORDS['genome.2993'], WORDS['genome.2994']]],
    [WORDS['genome.2995'], WORDS['genome.2996'], [WORDS['genome.2865'], WORDS['genome.2997']]]);
  ex('mv-ig', 'ig', WORDS['genome.2998'], WORDS['genome.2999'], WORDS['genome.3000'], [
    W(WORDS['genome.3001'], [WORDS['genome.3002'], WORDS['genome.3003']]),
    W(WORDS['genome.3004'], [WORDS['genome.3005']]),
    W(WORDS['genome.3006'], [WORDS['genome.3007'], WORDS['genome.3008']])]);
  lesson('photodeep', 'photosynthesis', WORDS['genome.3009'], { IGCSE: '6', CAPS: WORDS['genome.3010'] },
    [WORDS['genome.3011'], WORDS['genome.3012'], WORDS['genome.3013']],
    [[WORDS['genome.3014'], 'yellow', 'purple', 'blue-black', 'colourless', WORDS['genome.3015']], [WORDS['genome.3016'], 'stroma', WORDS['genome.124'], 'vacuole', 'nucleus', WORDS['genome.3017']]],
    [WORDS['genome.3018'], WORDS['genome.3019'], [WORDS['genome.3020'], WORDS['genome.3021']]]);
  ex('ph-11', '11', 'Photosynthesis', 'Pondweed', WORDS['genome.3022'], [
    W(WORDS['genome.3023'], [WORDS['genome.3024'], WORDS['genome.3025']]),
    W(WORDS['genome.3026'], ['control', WORDS['genome.3027']]),
    W(WORDS['genome.3028'], ['ATP', WORDS['genome.3029']])]);
  ex('ph-ig', 'ig', WORDS['genome.3030'], WORDS['genome.3031'], WORDS['genome.3032'], [
    W(WORDS['genome.3033'], [WORDS['genome.3034'], WORDS['genome.3035']]),
    T(WORDS['genome.3036'], WORDS['genome.884']),
    MC(WORDS['genome.3037'], ['nectar', 'cellulose', 'starch', 'nitrate'], WORDS['genome.3038'])]);
  lesson('plantdeep', 'transpiration', WORDS['genome.3039'], { EGCSE: '7.1', IGCSE: '8', CAPS: WORDS['genome.3040'] },
    [WORDS['genome.3041'], WORDS['genome.3042'], WORDS['genome.3043']],
    [[WORDS['genome.3044'], 'cohesion', 'osmosis', 'diffusion', 'guttation', WORDS['genome.3045']], [WORDS['genome.3046'], 'lignin', 'starch', 'protein', 'fat', 'Lignin.']],
    [WORDS['genome.3047'], WORDS['genome.3048'], ['evaporation', 'pull', 'cohesion']]);
  ex('pl-10', '10', WORDS['genome.1719'], WORDS['genome.3049'], WORDS['genome.3050'], [
    T(WORDS['genome.3051'], WORDS['genome.3052']),
    W(WORDS['genome.3053'], [WORDS['genome.3054'], WORDS['genome.3055']]),
    W(WORDS['genome.3056'], [WORDS['genome.3057'], WORDS['genome.3058']])]);
  ex('pl-ig', 'ig', WORDS['genome.3059'], 'A potometer', WORDS['genome.3060'], [
    W(WORDS['genome.3061'], ['π × 0.5² × 50', '39.3 mm³']),
    W(WORDS['genome.3062'], [WORDS['genome.3063'], WORDS['genome.3064']]),
    T(WORDS['genome.3065'], 'Phloem')]);
  ex('pl-10t', '10', WORDS['genome.1699'], 'Tissues', WORDS['genome.3066'], [
    T(WORDS['genome.3067'], 'Parenchyma'),
    W(WORDS['genome.3068'], [WORDS['genome.3069'], WORDS['genome.3070']]),
    W(WORDS['genome.3071'], [WORDS['genome.3072'], WORDS['genome.3073']], 1)]);
  lesson('flowers', 'plantrepro', WORDS['genome.3074'], { EGCSE: '13', IGCSE: '16', CAPS: WORDS['genome.3075'] },
    [WORDS['genome.3076'], WORDS['genome.3077'], WORDS['genome.3078']],
    [[WORDS['genome.3079'], 'fruit', 'seed', 'petal', 'pollen', WORDS['genome.3080']], [WORDS['genome.3081'], 'ferns', 'pines', 'maize', 'proteas', WORDS['genome.3082']]],
    [WORDS['genome.3083'], WORDS['genome.3084'], [WORDS['genome.3085'], WORDS['genome.3086'], WORDS['genome.3087']]]);
  ex('fl-ig', 'ig', '16 Reproduction', 'A flower', WORDS['genome.3088'], [
    W(WORDS['genome.3089'], [WORDS['genome.3090'], WORDS['genome.3091']]),
    W(WORDS['genome.3092'], [WORDS['genome.3093'], WORDS['genome.3094']]),
    T(WORDS['genome.3095'], 'Seed')]);
  ex('fl-eg', '45', WORDS['genome.2763'], 'Maize', WORDS['genome.3096'], [
    W(WORDS['genome.3097'], [WORDS['genome.3098'], WORDS['genome.3099'], WORDS['genome.3087'], WORDS['genome.3100']], 2),
    W(WORDS['genome.3101'], [WORDS['genome.3102']]),
    W(WORDS['genome.3103'], [WORDS['genome.3104'], WORDS['genome.3105'], WORDS['genome.3106']], 2)]);
  ex('fl-7', '7', WORDS['genome.3107'], 'Seeds', WORDS['genome.3108'], [
    T(WORDS['genome.3109'], 'Radicle'),
    W(WORDS['genome.3110'], [WORDS['genome.3111'], WORDS['genome.3112']]),
    MC(WORDS['genome.3113'], ['anther', 'stigma', 'ovary', 'sepal'], WORDS['genome.3114'])]);
  ex('fl-11', '11', WORDS['genome.1843'], WORDS['genome.1844'], WORDS['genome.3115'], [
    W(WORDS['genome.3116'], [WORDS['genome.3117']]),
    W(WORDS['genome.3118'], [WORDS['genome.3119'], WORDS['genome.3120']]),
    T(WORDS['genome.3121'], 'Endemic')]);
  lesson('tropismdeep', 'tropism', WORDS['genome.3122'], { EGCSE: '11.4', CAPS: WORDS['genome.782'] },
    [WORDS['genome.3123'], WORDS['genome.3124'], WORDS['genome.3125']],
    [[WORDS['genome.3126'], 'straight', 'upwards', WORDS['genome.3127'], 'downwards', WORDS['genome.3128']], [WORDS['genome.3129'], WORDS['genome.3130'], WORDS['genome.3131'], WORDS['genome.3132'], WORDS['genome.3133'], WORDS['genome.3134']]],
    [WORDS['genome.3135'], WORDS['genome.3136'], [WORDS['genome.3137'], WORDS['genome.3138']]]);
  ex('tr-12', '12', WORDS['genome.781'], 'A klinostat', WORDS['genome.3139'], [
    W(WORDS['genome.3140'], [WORDS['genome.3141'], WORDS['genome.3142']]),
    W(WORDS['genome.3143'], [WORDS['genome.3144'], WORDS['genome.3145']]),
    W(WORDS['genome.3146'], ['thorns', 'chemicals', 'hairs'], 2)]);
  ex('tr-eg', '45', WORDS['genome.2638'], WORDS['genome.3147'], WORDS['genome.3148'], [
    T(WORDS['genome.3149'], WORDS['genome.3150']),
    W(WORDS['genome.3151'], [WORDS['genome.3152'], WORDS['genome.3153']]),
    MC(WORDS['genome.3154'], ['ethene', 'oxygen', 'nitrogen', 'helium'], 'Ethene.')]);
  lesson('foodwebdeep', 'foodweb', WORDS['genome.3155'], { EGCSE: '16', IGCSE: '19', CAPS: WORDS['genome.3156'] },
    [WORDS['genome.3157'], WORDS['genome.3158'], WORDS['genome.3159']],
    [[WORDS['genome.3160'], 'scavenger', 'producer', 'herbivore', 'decomposer', WORDS['genome.3161']], [WORDS['genome.3162'], 'energy', 'numbers', 'biomass', WORDS['genome.290'], WORDS['genome.3163']]],
    [WORDS['genome.3164'], WORDS['genome.3165'], [WORDS['genome.3166'], WORDS['genome.828']]]);
  ex('fw-ig', 'ig', WORDS['genome.3167'], 'A savanna', WORDS['genome.3168'], [
    W(WORDS['genome.3169'], [WORDS['genome.3170'], WORDS['genome.3171']]),
    T(WORDS['genome.3172'], WORDS['genome.3173']),
    W(WORDS['genome.3174'], [WORDS['genome.3175'], WORDS['genome.3176']])]);
  ex('fw-eg', '45', WORDS['genome.3177'], 'A tree', WORDS['genome.3178'], [
    W(WORDS['genome.3179'], [WORDS['genome.3180'], WORDS['genome.3181']]),
    W(WORDS['genome.3182'], [WORDS['genome.3183']]),
    W(WORDS['genome.3184'], ['respiration', 'combustion', 'decomposition'], 2)]);
  ex('fw-8', '8', 'Ecosystems', WORDS['genome.3185'], WORDS['genome.3186'], [
    T(WORDS['genome.3187'], 'Insectivore'),
    T(WORDS['genome.3188'], 'Omnivore'),
    W(WORDS['genome.3189'], ['drought', 'floods', 'poaching', 'pollution'], 2)]);
  ex('fw-10', '10', WORDS['genome.1752'], 'Water', WORDS['genome.3190'], [
    W(WORDS['genome.3191'], ['condensation']),
    W(WORDS['genome.3192'], ['evaporation', 'transpiration']),
    MC(WORDS['genome.3193'], ['1', '2', '3', '4'], WORDS['genome.3194'])]);
  ex('fw-5', '5', WORDS['genome.519'], WORDS['genome.3195'], WORDS['genome.3196'], [
    T(WORDS['genome.3197'], 'Herbivore'),
    W(WORDS['genome.3198'], [WORDS['genome.3199']]),
    MC(WORDS['genome.3200'], ['carnivore', 'herbivore', 'plant', 'producer'], WORDS['genome.3201'])]);
  ex('fw-6', '6', WORDS['genome.3202'], WORDS['genome.3203'], WORDS['genome.3204'], [
    T(WORDS['genome.3205'], 'Nutrients'),
    W(WORDS['genome.3206'], ['fungi', WORDS['genome.3207'], WORDS['genome.3208']], 2),
    W(WORDS['genome.3209'], ['fire', WORDS['genome.3210'], 'drought'], 1)]);
  lesson('populationdeep', 'population', WORDS['genome.3211'], { IGCSE: '19', CAPS: WORDS['genome.670'] },
    [WORDS['genome.3212'], WORDS['genome.3213'], WORDS['genome.3214']],
    [[WORDS['genome.3215'], WORDS['genome.3216'], WORDS['genome.3217'], WORDS['genome.3218'], WORDS['genome.3219'], WORDS['genome.3220']], [WORDS['genome.3221'], 'mutualism', 'parasitism', 'predation', 'competition', WORDS['genome.3222']]],
    [WORDS['genome.3223'], WORDS['genome.3224'], [WORDS['genome.3225'], WORDS['genome.3226']]]);
  ex('po-11', '11', WORDS['genome.669'], WORDS['genome.3227'], WORDS['genome.3228'], [
    W(WORDS['genome.3229'], ['40 × 50 ÷ 10', '200']),
    W(WORDS['genome.3230'], [WORDS['genome.3231'], WORDS['genome.3232'], WORDS['genome.3233']], 2),
    W(WORDS['genome.3234'], [WORDS['genome.3235'], WORDS['genome.3236']])]);
  ex('po-ig', 'ig', WORDS['genome.3167'], WORDS['genome.3237'], WORDS['genome.3238'], [
    W(WORDS['genome.3239'], ['lag', 'exponential', 'stationary', 'death'], 4),
    W(WORDS['genome.3240'], [WORDS['genome.3241'], WORDS['genome.3242']]),
    T(WORDS['genome.3243'], WORDS['genome.3244'])]);
  ex('po-7', '7', 'Biosphere', 'Earth', WORDS['genome.3245'], [
    T(WORDS['genome.3246'], 'Lithosphere'),
    T(WORDS['genome.3247'], 'Hydrosphere'),
    W(WORDS['genome.3248'], ['growth', 'reproduction', 'feeding', 'moving', 'excretion', 'sensing'], 3)]);
  lesson('biomes', 'biomes', WORDS['genome.3249'], { CAPS: WORDS['genome.3250'] },
    [WORDS['genome.3251'], WORDS['genome.3252'], WORDS['genome.3253']],
    [[WORDS['genome.3254'], 'fynbos', 'savanna', 'grassland', 'forest', 'Fynbos.'], [WORDS['genome.3255'], 'cooler', 'warmer', WORDS['genome.381'], WORDS['genome.3256'], WORDS['genome.3257']]],
    [WORDS['genome.3258'], WORDS['genome.3259'], [WORDS['genome.3260'], WORDS['genome.3261']]]);
  ex('bm-10', '10', WORDS['genome.1752'], 'A hillside', WORDS['genome.3262'], [
    W(WORDS['genome.3263'], ['north-facing', WORDS['genome.3264']]),
    W(WORDS['genome.3265'], ['pH', 'humus', 'texture', WORDS['genome.3266']], 2),
    W(WORDS['genome.3267'], [WORDS['genome.3268'], WORDS['genome.3269']])]);
  lesson('impact', 'pollution', WORDS['genome.3270'], { EGCSE: '17, 18', IGCSE: '20', CAPS: WORDS['genome.3271'] },
    [WORDS['genome.3272'], WORDS['genome.3273'], WORDS['genome.3274']],
    [[WORDS['genome.3275'], WORDS['genome.3276'], WORDS['genome.3277'], WORDS['genome.3278'], WORDS['genome.3279'], WORDS['genome.3280']], [WORDS['genome.3281'], WORDS['genome.3282'], WORDS['genome.3283'], 'a fish', 'a fertiliser', WORDS['genome.3284']]],
    [WORDS['genome.3285'], WORDS['genome.3286'], [WORDS['genome.3287'], WORDS['genome.3288']]]);
  ex('hi-ig', 'ig', WORDS['genome.3289'], 'A fishery', WORDS['genome.3290'], [
    W(WORDS['genome.3291'], ['quotas', WORDS['genome.3292'], WORDS['genome.3293'], WORDS['genome.3294']], 2),
    W(WORDS['genome.3295'], [WORDS['genome.3296'], WORDS['genome.3297']]),
    W(WORDS['genome.3298'], ['non-biodegradable', WORDS['genome.3299']])]);
  ex('hi-11', '11', WORDS['genome.1861'], 'A dam', WORDS['genome.3300'], [
    W(WORDS['genome.3301'], [WORDS['genome.3302'], WORDS['genome.3303']]),
    W(WORDS['genome.3304'], [WORDS['genome.3305'], WORDS['genome.3306']]),
    W(WORDS['genome.3307'], ['100 × 1 + 20 × 2.3', '146 kg'])]);
  ex('hi-12', '12', WORDS['genome.3308'], WORDS['genome.3309'], WORDS['genome.3310'], [
    T(WORDS['genome.3311'], 'Desertification'),
    W(WORDS['genome.3312'], ['overgrazing', 'drought', WORDS['genome.3313']], 2),
    W(WORDS['genome.3314'], [WORDS['genome.3315'], WORDS['genome.3316']])]);
  ex('hi-egb', '45', 'Biodiversity', WORDS['genome.3317'], WORDS['genome.3318'], [
    W(WORDS['genome.3319'], [WORDS['genome.3320'], WORDS['genome.3321'], 'fire', 'pollution'], 2),
    T(WORDS['genome.3322'], WORDS['genome.3323'])]);
  ex('hi-egp', '45', 'Pollution', WORDS['genome.3324'], WORDS['genome.3325'], [
    T(WORDS['genome.3326'], WORDS['genome.3327']),
    W(WORDS['genome.3328'], [WORDS['genome.3329']], 1),
    W(WORDS['genome.3330'], [WORDS['genome.3331']])]);
  ex('hi-egc', '45', 'Conservation', 'Rhino', WORDS['genome.3332'], [
    W(WORDS['genome.3333'], [WORDS['genome.3334'], 'anti-poaching', WORDS['genome.3335'], 'education'], 2),
    W(WORDS['genome.3336'], [WORDS['genome.3337'], WORDS['genome.3338']])]);
  lesson('classifydeep', 'classify', WORDS['genome.3339'], { EGCSE: '2', CAPS: WORDS['genome.3340'] },
    [WORDS['genome.3341'], WORDS['genome.3342'], WORDS['genome.3343']],
    [[WORDS['genome.3344'], 'order', 'family', 'genus', 'phylum', WORDS['genome.3345']], [WORDS['genome.3346'], 'snail', 'frog', 'snake', 'bird', WORDS['genome.3347']]],
    [WORDS['genome.3348'], WORDS['genome.3349'], [WORDS['genome.3350'], WORDS['genome.3351']]]);
  ex('cy-eg', '45', 'Classification', 'Sorting', WORDS['genome.3352'], [
    W(WORDS['genome.3353'], ['class', 'order', 'family', 'genus']),
    T(WORDS['genome.3354'], 'Nematodes'),
    T(WORDS['genome.3355'], 'Molluscs')]);
  ex('cy-11', '11', WORDS['genome.658'], WORDS['genome.1853'], WORDS['genome.3356'], [
    W(WORDS['genome.3357'], [WORDS['genome.3358']]),
    W(WORDS['genome.3359'], [WORDS['genome.3360'], WORDS['genome.3361']]),
    MC(WORDS['genome.3362'], [WORDS['genome.3363'], WORDS['genome.3364'], 'a backbone', WORDS['genome.3365']], 'Radial.')]);
  ex('cy-7', '7', 'Biodiversity', WORDS['genome.3366'], WORDS['genome.3367'], [
    T(WORDS['genome.3368'], 'Exoskeleton'),
    W(WORDS['genome.3369'], ['mollusc', 'gymnosperm']),
    MC(WORDS['genome.3370'], ['Linnaeus', 'Darwin', 'Hooke', 'Mendel'], WORDS['genome.3371'])]);
  ex('cy-5', '5', WORDS['genome.3372'], WORDS['genome.3373'], WORDS['genome.3374'], [
    T(WORDS['genome.3375'], 'Invertebrate'),
    W(WORDS['genome.3376'], [WORDS['genome.3377']]),
    MC(WORDS['genome.3378'], ['tortoise', 'worm', 'snail', 'spider'], WORDS['genome.3379'])]);
  ex('cy-4', '4', WORDS['genome.3380'], 'Coats', WORDS['genome.3381'], [
    W(WORDS['genome.3382'], [WORDS['genome.3383'], WORDS['genome.3384']]),
    T(WORDS['genome.3385'], WORDS['genome.3386']),
    W(WORDS['genome.3387'], ['protects', WORDS['genome.3388'], WORDS['genome.3389']], 1)]);
  lesson('lifehistorydeep', 'lifehistory', WORDS['genome.3390'], { CAPS: WORDS['genome.488'] },
    [WORDS['genome.3391'], WORDS['genome.3392'], WORDS['genome.3393']],
    [[WORDS['genome.3394'], 'Mesozoic', 'Cenozoic', 'Palaeozoic', WORDS['genome.3395'], WORDS['genome.3396']], [WORDS['genome.3397'], WORDS['genome.3398'], WORDS['genome.3399'], WORDS['genome.3400'], 'a meteorite', WORDS['genome.3401']]],
    [WORDS['genome.3402'], WORDS['genome.3403'], [WORDS['genome.3404'], WORDS['genome.3405']]]);
  ex('lh-10', '10', WORDS['genome.487'], WORDS['genome.3406'], WORDS['genome.3407'], [
    W(WORDS['genome.3408'], [WORDS['genome.3409'], '11,460 years']),
    W(WORDS['genome.3410'], ['Palaeozoic', 'Mesozoic', 'Cenozoic'], 3),
    W(WORDS['genome.3411'], [WORDS['genome.3412'], WORDS['genome.3413']])]);
  lesson('humanevodeep', 'humanevo', WORDS['genome.3414'], { CAPS: WORDS['genome.691'] },
    [WORDS['genome.3415'], WORDS['genome.3416'], WORDS['genome.3417']],
    [[WORDS['genome.3418'], WORDS['genome.3419'], WORDS['genome.3420'], WORDS['genome.3421'], WORDS['genome.3422'], WORDS['genome.3423']], [WORDS['genome.3424'], 'Malapa', 'Olduvai', 'Laetoli', 'Hadar', WORDS['genome.3425']]],
    [WORDS['genome.3426'], WORDS['genome.3427'], [WORDS['genome.3428'], 'prognathous', WORDS['genome.3429']]]);
  ex('he-12', '12', WORDS['genome.690'], WORDS['genome.3430'], WORDS['genome.3431'], [
    T(WORDS['genome.3432'], WORDS['genome.3433']),
    W(WORDS['genome.3434'], [WORDS['genome.3435'], WORDS['genome.3436'], WORDS['genome.3437'], WORDS['genome.3438']], 2),
    W(WORDS['genome.3439'], [WORDS['genome.3440'], WORDS['genome.3441']])]);
  lesson('selectiondeep', 'selection', WORDS['genome.3442'], { CAPS: WORDS['genome.3443'], IGCSE: '18' },
    [WORDS['genome.3444'], WORDS['genome.3445'], WORDS['genome.3446']],
    [[WORDS['genome.3447'], WORDS['genome.3448'], WORDS['genome.280'], 'a mutation', 'a clone', WORDS['genome.3449']], [WORDS['genome.3450'], WORDS['genome.3451'], WORDS['genome.3452'], WORDS['genome.3453'], WORDS['genome.3454'], WORDS['genome.3455']]],
    [WORDS['genome.3456'], WORDS['genome.3457'], [WORDS['genome.3458'], WORDS['genome.3459'], WORDS['genome.3460']]]);
  ex('sl-12', '12', WORDS['genome.1120'], WORDS['genome.3461'], WORDS['genome.3462'], [
    W(WORDS['genome.3463'], [WORDS['genome.3464'], WORDS['genome.3465']]),
    W(WORDS['genome.3466'], [WORDS['genome.3467'], WORDS['genome.3468']]),
    T(WORDS['genome.3469'], 'Biogeography')]);
  ex('sl-ig', 'ig', WORDS['genome.3470'], WORDS['genome.3471'], WORDS['genome.3472'], [
    W(WORDS['genome.3473'], [WORDS['genome.3474'], WORDS['genome.3475']]),
    W(WORDS['genome.3476'], ['variation', WORDS['genome.3477']]),
    MC(WORDS['genome.3478'], ['a population', WORDS['genome.3479'], 'a rock', WORDS['genome.1669']], WORDS['genome.3480'])]);
  lesson('dnadeep', 'dna', WORDS['genome.3481'], { CAPS: WORDS['genome.3482'], IGCSE: '17' },
    [WORDS['genome.3483'], WORDS['genome.3484'], WORDS['genome.3485']],
    [[WORDS['genome.3486'], 'a base', 'a fat', WORDS['genome.3487'], 'a vitamin', 'A base.'], [WORDS['genome.3488'], WORDS['genome.3489'], WORDS['genome.2942'], WORDS['genome.2941'], WORDS['genome.2939'], 'Franklin.']],
    [WORDS['genome.3490'], WORDS['genome.3491'], [WORDS['genome.3492'], WORDS['genome.3493']]]);
  ex('dn-12', '12', WORDS['genome.1963'], WORDS['genome.3494'], WORDS['genome.3495'], [
    T(WORDS['genome.3496'], WORDS['genome.3497']),
    W(WORDS['genome.3498'], [WORDS['genome.3499'], WORDS['genome.3500']]),
    W(WORDS['genome.3501'], [WORDS['genome.3502'], WORDS['genome.3503']], 1)]);
  ex('dn-eg', '45', WORDS['genome.3504'], WORDS['genome.3505'], WORDS['genome.3506'], [
    W(WORDS['genome.3507'], [WORDS['genome.3508']]),
    T(WORDS['genome.3509'], WORDS['genome.3510']),
    W(WORDS['genome.3511'], ['2²', '4'])]);
  lesson('foodkeeping', 'foodprocess', WORDS['genome.3512'], { CAPS: WORDS['genome.3513'] },
    [WORDS['genome.592'], WORDS['genome.3514'], WORDS['genome.3515']],
    [[WORDS['genome.3516'], 'drying', 'boiling', 'washing', 'cutting', WORDS['genome.3517']], [WORDS['genome.3518'], 'vinegar', 'air', 'light', 'sand', WORDS['genome.3519']]],
    [WORDS['genome.3520'], WORDS['genome.3521'], [WORDS['genome.3522'], WORDS['genome.3523']]]);
  ex('fk-6', '6', WORDS['genome.591'], WORDS['genome.3524'], WORDS['genome.3525'], [
    W(WORDS['genome.3526'], ['dry', 'freeze', 'pickle'], 2),
    T(WORDS['genome.3527'], 'Emasi'),
    W(WORDS['genome.3528'], [WORDS['genome.3529']])]);
  ex('he-12v', '12', WORDS['genome.690'], WORDS['genome.3530'], WORDS['genome.3531'], [
    W(WORDS['genome.3532'], ['creationism', WORDS['genome.3533'], WORDS['genome.3534']], 1),
    W(WORDS['genome.3535'], [WORDS['genome.3536'], WORDS['genome.3537']]),
    T(WORDS['genome.3538'], WORDS['genome.3539'])]);
})();
