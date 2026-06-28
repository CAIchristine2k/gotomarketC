/* =====================================================================
   ODY — B2C Go-to-Market Microsite
   i18n dictionaries (FR default · EN · ZH) + language switching
   ===================================================================== */

const I18N = {
  /* ------------------------------------------------------------------ */
  /* FRANÇAIS (default)                                                  */
  /* ------------------------------------------------------------------ */
  fr: {
    meta_title: "ODY — Stratégie Go-to-Market B2C",
    confidential: "Stratégie Go-to-Market B2C — Plan de croissance sur 6 mois",
    brand_sub: "Croissance B2C",

    // Navigation
    nav_vision: "Vision",
    nav_strategy: "Stratégie",
    nav_influence: "Influence",
    nav_network: "Commerçants",
    nav_events: "Événements",
    nav_referral: "Parrainage",
    nav_ads: "Publicité",
    nav_content: "Contenu",
    nav_community: "Communauté",
    nav_product: "Produit",

    // Slide 1 — Vision & Objectifs
    s1_eyebrow: "Vision & Objectifs",
    s1_title: "Faire d'ODY le réflexe quotidien pour découvrir le meilleur autour de soi",
    s1_lead:
      "Faire d'ODY la plateforme incontournable pour découvrir les meilleurs restaurants, cafés, bars, activités, promotions et expériences autour de soi.",
    s1_stat1_label: "Utilisateurs inscrits (6 mois)",
    s1_stat2_label: "Commerces partenaires actifs",
    s1_stat3_label: "Coût d'acquisition (CAC)",
    s1_obj_title: "Objectifs à 6 mois",
    s1_obj_1: "100 000+ utilisateurs inscrits",
    s1_obj_2: "500+ commerces partenaires actifs",
    s1_obj_3: "Construire un moteur d'acquisition scalable",
    s1_obj_4: "Réduire le coût d'acquisition client (CAC)",
    s1_obj_5: "Développer une communauté forte autour d'ODY",

    // Slide 2 — Stratégie de croissance
    s2_eyebrow: "Notre stratégie de croissance",
    s2_title: "Plusieurs moteurs de croissance qui se renforcent mutuellement",
    s2_lead:
      "Plutôt que de dépendre d'un seul canal d'acquisition, ODY s'appuie sur sept piliers complémentaires.",
    s2_p1: "Marketing d'influence",
    s2_p2: "Réseau de commerçants (B2B → B2C)",
    s2_p3: "Événements & partenariats stratégiques",
    s2_p4: "Parrainage & bouche-à-oreille",
    s2_p5: "Publicité payante",
    s2_p6: "Marketing de contenu & SEO",
    s2_p7: "Community Management & engagement",
    s2_goal_label: "Notre objectif",
    s2_goal_text:
      "Créer un cercle vertueux où chaque nouveau commerçant et chaque nouvel utilisateur contribuent à attirer de nouveaux utilisateurs.",

    // Slide 3 — Marketing d'influence
    s3_eyebrow: "Pilier 1 · Marketing d'influence",
    s3_title: "Être visible quotidiennement sur les réseaux sociaux",
    s3_lead:
      "Collaborer avec des créateurs de contenu pour générer un flux constant de vidéos, d'impressions et de téléchargements.",
    s3_strat_title: "Stratégie — créateurs ciblés",
    s3_strat_1: "Créateurs food",
    s3_strat_2: "Influenceurs lifestyle",
    s3_strat_3: "Créateurs étudiants",
    s3_strat_4: "Créateurs voyage",
    s3_strat_5: "Spécialistes des bonnes adresses",
    s3_strat_6: "Micro-influenceurs",
    s3_strat_7: "Influenceurs de taille moyenne",
    s3_month_title: "Objectifs mensuels",
    s3_month_1: "20 collaborations avec des influenceurs",
    s3_month_2: "150+ vidéos publiées chaque mois",
    s3_month_3: "TikTok · Instagram Reels · YouTube Shorts",
    s3_kpi_title: "Indicateurs de performance",
    s3_kpi1_value: "1 M",
    s3_kpi1_label: "Impressions mensuelles",
    s3_kpi2_value: "20 000",
    s3_kpi2_label: "Téléchargements / mois",
    s3_kpi3_value: "< 1 €",
    s3_kpi3_label: "CAC",
    s3_kpi4_value: "Élevé",
    s3_kpi4_label: "Taux d'engagement",

    // Slide 4 — Réseau de commerçants
    s4_eyebrow: "Pilier 2 · Réseau de commerçants",
    s4_title: "Notre plus grand avantage concurrentiel",
    s4_lead:
      "Contrairement à la plupart des applications B2C, ODY dispose déjà d'un réseau de commerçants partenaires. Chaque commerçant devient un véritable canal d'acquisition.",
    s4_ch_title: "Canaux d'acquisition",
    s4_ch_1: "Programme de fidélité",
    s4_ch_2: "Promo Game",
    s4_ch_3: "Emails de confirmation de réservation",
    s4_ch_4: "Emails de confirmation de commande",
    s4_ch_5: "Campagnes CRM",
    s4_ch_6: "Email marketing",
    s4_ch_7: "Notifications push",
    s4_ch_8: "QR Codes",
    s4_ch_9: "Flyers",
    s4_ch_10: "Recommandations des équipes",
    s4_ch_11: "Affichage sur les tables",
    s4_ch_12: "Tickets de caisse",
    s4_funnel_title: "Potentiel estimé",
    s4_funnel_base: "Base moyenne de clients par commerçant",
    s4_funnel_s1_label: "Commerçants partenaires",
    s4_funnel_s2_label: "Clients touchés",
    s4_funnel_s3_label: "Taux de conversion",
    s4_funnel_s4_label: "Nouveaux utilisateurs B2C",
    s4_note:
      "Un canal extrêmement rentable : les commerçants disposent déjà d'une relation directe avec leurs clients.",

    // Slide 5 — Événements & partenariats
    s5_eyebrow: "Pilier 3 · Événements & partenariats",
    s5_title: "Développer la notoriété en créant des expériences mémorables",
    s5_goal_title: "Objectifs mensuels",
    s5_goal_1: "2 à 4 événements majeurs",
    s5_goal_2: "10 nouveaux partenariats stratégiques",
    s5_ev_title: "Exemples d'événements",
    s5_ev_1: "Festivals culinaires",
    s5_ev_2: "Brunch Week",
    s5_ev_3: "Happy Hours",
    s5_ev_4: "Soirées étudiantes",
    s5_ev_5: "Parcours découverte de la ville",
    s5_ev_6: "Rencontres avec des créateurs de contenu",
    s5_pa_title: "Partenariats stratégiques",
    s5_pa_1: "Universités",
    s5_pa_2: "Hôtels",
    s5_pa_3: "Offices de tourisme",
    s5_pa_4: "Espaces de coworking",
    s5_pa_5: "Centres commerciaux",
    s5_pa_6: "Marques locales",
    s5_pa_7: "Organisateurs d'événements",
    s5_out_title: "Chaque événement génère",
    s5_out_1: "Du contenu pour les réseaux sociaux",
    s5_out_2: "Des retombées presse",
    s5_out_3: "Des collaborations avec des influenceurs",
    s5_out_4: "Du contenu créé par les utilisateurs (UGC)",
    s5_out_5: "De nouveaux téléchargements",

    // Slide 6 — Parrainage & bouche-à-oreille
    s6_eyebrow: "Pilier 4 · Parrainage & bouche-à-oreille",
    s6_title: "La meilleure acquisition provient d'utilisateurs satisfaits",
    s6_lead: "Récompenser les utilisateurs qui invitent leurs proches.",
    s6_rw_title: "Récompenses",
    s6_rw_1: "XP",
    s6_rw_2: "Coupons",
    s6_rw_3: "Points fidélité",
    s6_rw_4: "Récompenses exclusives",
    s6_rw_5: "Expériences premium",
    s6_sh_title: "Un produit que l'on a envie de partager",
    s6_sh_1: "Promotions exclusives",
    s6_sh_2: "Adresses secrètes",
    s6_sh_3: "Recommandations entre amis",
    s6_sh_4: "Listes d'envies partagées",
    s6_sh_5: "Activités de groupe",
    s6_goal_label: "Objectif",
    s6_goal_text:
      "20 à 30 % des nouveaux utilisateurs proviennent du parrainage.",

    // Slide 7 — Publicité payante
    s7_eyebrow: "Pilier 5 · Publicité payante",
    s7_title: "Accélérer les leviers déjà performants",
    s7_lead:
      "La croissance organique reste la priorité. La publicité sert à accélérer les leviers déjà performants.",
    s7_pl_1: "Meta Ads",
    s7_pl_2: "TikTok Ads",
    s7_pl_3: "Google App Campaigns",
    s7_pl_4: "Apple Search Ads",
    s7_note:
      "Les budgets publicitaires seront augmentés uniquement lorsque les campagnes démontreront une rentabilité positive.",

    // Slide 8 — Marketing de contenu & SEO
    s8_eyebrow: "Pilier 6 · Contenu & SEO",
    s8_title: "ODY n'est pas seulement une application — c'est une marque média",
    s8_lead:
      "Produire du contenu chaque semaine pour générer un trafic organique continu, sans dépendre de la publicité.",
    s8_ct_title: "Types de contenu",
    s8_ct_1: "Contenu généré par les utilisateurs (UGC)",
    s8_ct_2: "Recommandations locales",
    s8_ct_3: "Portraits de commerçants",
    s8_ct_4: "Guides de quartiers",
    s8_ct_5: "Sélections des meilleures adresses",
    s8_seo_title: "SEO",
    s8_seo_1: "Indexation Google",
    s8_seo_2: "Pages d'atterrissage",
    s8_seo_3: "Référencement local",
    s8_seo_4: "Pages catégories",
    s8_seo_5: "Pages villes",
    s8_goal_label: "Objectif",
    s8_goal_text:
      "Générer un trafic organique continu sans dépendre de la publicité.",

    // Slide 9 — Community Management
    s9_eyebrow: "Pilier 7 · Community Management",
    s9_title: "Une communauté engagée, moteur de croissance durable",
    s9_act_title: "Actions quotidiennes",
    s9_act_1: "Répondre à tous les commentaires",
    s9_act_2: "Répondre à tous les messages privés",
    s9_act_3: "Repartager le contenu des utilisateurs",
    s9_act_4: "Interagir avec les créateurs",
    s9_act_5: "Mettre en avant les commerçants",
    s9_act_6: "Organiser des jeux-concours",
    s9_act_7: "Lancer des défis communautaires",
    s9_act_8: "Réaliser des sondages",
    s9_act_9: "Organiser des sessions de questions-réponses",
    s9_act_10: "Mettre en avant les membres de la communauté",
    s9_act_11: "Célébrer les étapes importantes",
    s9_prog_title: "Programmes communautaires",
    s9_prog_1: "Ambassadeurs ODY",
    s9_prog_2: "Ambassadeurs étudiants",
    s9_prog_3: "Programme Créateurs",
    s9_prog_4: "Communauté VIP",
    s9_prog_5: "Bêta-testeurs",
    s9_com_title: "Communication",
    s9_com_1: "Notifications push",
    s9_com_2: "Newsletter hebdomadaire",
    s9_com_3: "Actualités de la communauté",
    s9_com_4: "Rappels d'événements",
    s9_goal_label: "Objectif",
    s9_goal_text:
      "Transformer les utilisateurs en véritables ambassadeurs de la marque.",

    // Slide 10 — Product-Led Growth
    s10_eyebrow: "Product-Led Growth & amélioration continue",
    s10_title: "Le marketing attire les utilisateurs. Le produit les fait rester.",
    s10_pri_title: "Priorités produit",
    s10_pri_1: "De meilleures recommandations",
    s10_pri_2: "Personnalisation grâce à l'IA",
    s10_pri_3: "Un onboarding plus fluide",
    s10_pri_4: "Une recherche plus performante",
    s10_pri_5: "Plus d'offres exclusives",
    s10_pri_6: "Plus de gamification",
    s10_pri_7: "Amélioration du programme de fidélité",
    s10_pri_8: "Optimisation du parrainage",
    s10_pri_9: "Qualité des commerçants partenaires",
    s10_pri_10: "Amélioration continue de l'expérience utilisateur",
    s10_opt_title: "Optimisation continue — chaque mois",
    s10_opt_1: "Analyser le comportement des utilisateurs",
    s10_opt_2: "Optimiser l'onboarding",
    s10_opt_3: "Améliorer la rétention",
    s10_opt_4: "Augmenter l'engagement",
    s10_opt_5: "Déployer de nouvelles fonctionnalités",
    s10_opt_6: "Supprimer les points de friction",
    s10_outro:
      "Un excellent produit génère naturellement du bouche-à-oreille et réduit durablement les coûts d'acquisition.",
  },

  /* ------------------------------------------------------------------ */
  /* ENGLISH                                                            */
  /* ------------------------------------------------------------------ */
  en: {
    meta_title: "ODY — B2C Go-to-Market Strategy",
    confidential: "B2C Go-to-Market Strategy — 6-month growth plan",
    brand_sub: "B2C Growth",

    nav_vision: "Vision",
    nav_strategy: "Strategy",
    nav_influence: "Influence",
    nav_network: "Merchants",
    nav_events: "Events",
    nav_referral: "Referral",
    nav_ads: "Paid ads",
    nav_content: "Content",
    nav_community: "Community",
    nav_product: "Product",

    s1_eyebrow: "Vision & Goals",
    s1_title: "Make ODY the daily go-to for discovering the best around you",
    s1_lead:
      "Make ODY the must-have platform for discovering the best restaurants, cafés, bars, activities, deals and experiences around you.",
    s1_stat1_label: "Registered users (6 mo)",
    s1_stat2_label: "Active partner merchants",
    s1_stat3_label: "Customer acquisition cost (CAC)",
    s1_obj_title: "6-month goals",
    s1_obj_1: "100,000+ registered users",
    s1_obj_2: "500+ active partner merchants",
    s1_obj_3: "Build a scalable acquisition engine",
    s1_obj_4: "Lower customer acquisition cost (CAC)",
    s1_obj_5: "Grow a strong community around ODY",

    s2_eyebrow: "Our growth strategy",
    s2_title: "Multiple growth engines that reinforce one another",
    s2_lead:
      "Rather than relying on a single acquisition channel, ODY builds on seven complementary pillars.",
    s2_p1: "Influencer marketing",
    s2_p2: "Merchant network (B2B → B2C)",
    s2_p3: "Events & strategic partnerships",
    s2_p4: "Referral & word-of-mouth",
    s2_p5: "Paid advertising",
    s2_p6: "Content marketing & SEO",
    s2_p7: "Community management & engagement",
    s2_goal_label: "Our objective",
    s2_goal_text:
      "Create a virtuous circle where every new merchant and every new user helps attract more users.",

    s3_eyebrow: "Pillar 1 · Influencer marketing",
    s3_title: "Be visible every single day on social media",
    s3_lead:
      "Partner with content creators to generate a constant flow of videos, impressions and downloads.",
    s3_strat_title: "Strategy — target creators",
    s3_strat_1: "Food creators",
    s3_strat_2: "Lifestyle influencers",
    s3_strat_3: "Student creators",
    s3_strat_4: "Travel creators",
    s3_strat_5: "Local-gem specialists",
    s3_strat_6: "Micro-influencers",
    s3_strat_7: "Mid-tier influencers",
    s3_month_title: "Monthly targets",
    s3_month_1: "20 influencer collaborations",
    s3_month_2: "150+ videos published every month",
    s3_month_3: "TikTok · Instagram Reels · YouTube Shorts",
    s3_kpi_title: "Performance indicators",
    s3_kpi1_value: "1M",
    s3_kpi1_label: "Monthly impressions",
    s3_kpi2_value: "20,000",
    s3_kpi2_label: "Downloads / month",
    s3_kpi3_value: "< €1",
    s3_kpi3_label: "CAC",
    s3_kpi4_value: "High",
    s3_kpi4_label: "Engagement rate",

    s4_eyebrow: "Pillar 2 · Merchant network",
    s4_title: "Our biggest competitive advantage",
    s4_lead:
      "Unlike most B2C apps, ODY already has a network of partner merchants. Each merchant becomes a genuine acquisition channel.",
    s4_ch_title: "Acquisition channels",
    s4_ch_1: "Loyalty program",
    s4_ch_2: "Promo Game",
    s4_ch_3: "Booking confirmation emails",
    s4_ch_4: "Order confirmation emails",
    s4_ch_5: "CRM campaigns",
    s4_ch_6: "Email marketing",
    s4_ch_7: "Push notifications",
    s4_ch_8: "QR codes",
    s4_ch_9: "Flyers",
    s4_ch_10: "Staff recommendations",
    s4_ch_11: "Table displays",
    s4_ch_12: "Receipts",
    s4_funnel_title: "Estimated potential",
    s4_funnel_base: "Average customer base per merchant",
    s4_funnel_s1_label: "Partner merchants",
    s4_funnel_s2_label: "Customers reached",
    s4_funnel_s3_label: "Conversion rate",
    s4_funnel_s4_label: "New B2C users",
    s4_note:
      "An extremely cost-effective channel: merchants already have a direct relationship with their customers.",

    s5_eyebrow: "Pillar 3 · Events & partnerships",
    s5_title: "Build awareness by creating memorable experiences",
    s5_goal_title: "Monthly targets",
    s5_goal_1: "2 to 4 major events",
    s5_goal_2: "10 new strategic partnerships",
    s5_ev_title: "Event examples",
    s5_ev_1: "Food festivals",
    s5_ev_2: "Brunch Week",
    s5_ev_3: "Happy Hours",
    s5_ev_4: "Student nights",
    s5_ev_5: "City discovery trails",
    s5_ev_6: "Content creator meetups",
    s5_pa_title: "Strategic partnerships",
    s5_pa_1: "Universities",
    s5_pa_2: "Hotels",
    s5_pa_3: "Tourism offices",
    s5_pa_4: "Coworking spaces",
    s5_pa_5: "Shopping malls",
    s5_pa_6: "Local brands",
    s5_pa_7: "Event organizers",
    s5_out_title: "Every event generates",
    s5_out_1: "Social media content",
    s5_out_2: "Press coverage",
    s5_out_3: "Influencer collaborations",
    s5_out_4: "User-generated content (UGC)",
    s5_out_5: "New downloads",

    s6_eyebrow: "Pillar 4 · Referral & word-of-mouth",
    s6_title: "The best acquisition comes from happy users",
    s6_lead: "Reward users who invite the people close to them.",
    s6_rw_title: "Rewards",
    s6_rw_1: "XP",
    s6_rw_2: "Coupons",
    s6_rw_3: "Loyalty points",
    s6_rw_4: "Exclusive rewards",
    s6_rw_5: "Premium experiences",
    s6_sh_title: "A product worth sharing",
    s6_sh_1: "Exclusive deals",
    s6_sh_2: "Hidden gems",
    s6_sh_3: "Friend recommendations",
    s6_sh_4: "Shared wishlists",
    s6_sh_5: "Group activities",
    s6_goal_label: "Goal",
    s6_goal_text: "20–30% of new users come from referrals.",

    s7_eyebrow: "Pillar 5 · Paid advertising",
    s7_title: "Amplify the levers that already work",
    s7_lead:
      "Organic growth stays the priority. Advertising is used to accelerate the levers that already perform.",
    s7_pl_1: "Meta Ads",
    s7_pl_2: "TikTok Ads",
    s7_pl_3: "Google App Campaigns",
    s7_pl_4: "Apple Search Ads",
    s7_note:
      "Ad budgets will only be increased once campaigns demonstrate positive profitability.",

    s8_eyebrow: "Pillar 6 · Content & SEO",
    s8_title: "ODY isn't just an app — it's a media brand",
    s8_lead:
      "Produce content every week to generate continuous organic traffic, without depending on ads.",
    s8_ct_title: "Content types",
    s8_ct_1: "User-generated content (UGC)",
    s8_ct_2: "Local recommendations",
    s8_ct_3: "Merchant features",
    s8_ct_4: "Neighborhood guides",
    s8_ct_5: "Best-of lists",
    s8_seo_title: "SEO",
    s8_seo_1: "Google indexing",
    s8_seo_2: "Landing pages",
    s8_seo_3: "Local SEO",
    s8_seo_4: "Category pages",
    s8_seo_5: "City pages",
    s8_goal_label: "Goal",
    s8_goal_text:
      "Generate continuous organic traffic without depending on advertising.",

    s9_eyebrow: "Pillar 7 · Community management",
    s9_title: "An engaged community is a durable growth engine",
    s9_act_title: "Daily actions",
    s9_act_1: "Reply to every comment",
    s9_act_2: "Reply to every direct message",
    s9_act_3: "Reshare user content",
    s9_act_4: "Engage with creators",
    s9_act_5: "Spotlight merchants",
    s9_act_6: "Run giveaways",
    s9_act_7: "Launch community challenges",
    s9_act_8: "Run polls",
    s9_act_9: "Host Q&A sessions",
    s9_act_10: "Highlight community members",
    s9_act_11: "Celebrate milestones",
    s9_prog_title: "Community programs",
    s9_prog_1: "ODY Ambassadors",
    s9_prog_2: "Student Ambassadors",
    s9_prog_3: "Creator Program",
    s9_prog_4: "VIP Community",
    s9_prog_5: "Beta testers",
    s9_com_title: "Communication",
    s9_com_1: "Push notifications",
    s9_com_2: "Weekly newsletter",
    s9_com_3: "Community news",
    s9_com_4: "Event reminders",
    s9_goal_label: "Goal",
    s9_goal_text: "Turn users into genuine brand ambassadors.",

    s10_eyebrow: "Product-Led Growth & continuous improvement",
    s10_title: "Marketing brings users in. Product keeps them.",
    s10_pri_title: "Product priorities",
    s10_pri_1: "Better recommendations",
    s10_pri_2: "AI-powered personalization",
    s10_pri_3: "Smoother onboarding",
    s10_pri_4: "More powerful search",
    s10_pri_5: "More exclusive offers",
    s10_pri_6: "More gamification",
    s10_pri_7: "Improved loyalty program",
    s10_pri_8: "Optimized referrals",
    s10_pri_9: "Partner merchant quality",
    s10_pri_10: "Continuously improved user experience",
    s10_opt_title: "Continuous optimization — every month",
    s10_opt_1: "Analyze user behavior",
    s10_opt_2: "Optimize onboarding",
    s10_opt_3: "Improve retention",
    s10_opt_4: "Increase engagement",
    s10_opt_5: "Ship new features",
    s10_opt_6: "Remove points of friction",
    s10_outro:
      "A great product naturally generates word-of-mouth and durably lowers acquisition costs.",
  },

  /* ------------------------------------------------------------------ */
  /* 中文 (Chinese)                                                      */
  /* ------------------------------------------------------------------ */
  zh: {
    meta_title: "ODY — B2C 市场进入策略",
    confidential: "B2C 市场进入策略 — 6 个月增长计划",
    brand_sub: "B2C 增长",

    nav_vision: "愿景",
    nav_strategy: "策略",
    nav_influence: "影响力",
    nav_network: "商户",
    nav_events: "活动",
    nav_referral: "推荐",
    nav_ads: "付费广告",
    nav_content: "内容",
    nav_community: "社群",
    nav_product: "产品",

    s1_eyebrow: "愿景与目标",
    s1_title: "让 ODY 成为发现身边精彩的每日首选",
    s1_lead:
      "让 ODY 成为不可或缺的平台，帮助用户发现身边最好的餐厅、咖啡馆、酒吧、活动、优惠与体验。",
    s1_stat1_label: "注册用户（6 个月）",
    s1_stat2_label: "活跃合作商户",
    s1_stat3_label: "获客成本（CAC）",
    s1_obj_title: "6 个月目标",
    s1_obj_1: "10 万+ 注册用户",
    s1_obj_2: "500+ 活跃合作商户",
    s1_obj_3: "打造可规模化的获客引擎",
    s1_obj_4: "降低获客成本（CAC）",
    s1_obj_5: "围绕 ODY 建立强大社群",

    s2_eyebrow: "我们的增长策略",
    s2_title: "多个相互强化的增长引擎",
    s2_lead:
      "ODY 不依赖单一获客渠道，而是依托七大互补支柱协同发力。",
    s2_p1: "影响力营销",
    s2_p2: "商户网络（B2B → B2C）",
    s2_p3: "活动与战略合作",
    s2_p4: "推荐与口碑传播",
    s2_p5: "付费广告",
    s2_p6: "内容营销与 SEO",
    s2_p7: "社群运营与用户互动",
    s2_goal_label: "我们的目标",
    s2_goal_text:
      "构建良性循环：每一位新商户和每一位新用户都在为平台带来更多新用户。",

    s3_eyebrow: "支柱一 · 影响力营销",
    s3_title: "每天在社交媒体上保持曝光",
    s3_lead:
      "与内容创作者合作，持续产出视频、曝光与下载量。",
    s3_strat_title: "策略 — 目标创作者",
    s3_strat_1: "美食创作者",
    s3_strat_2: "生活方式博主",
    s3_strat_3: "学生创作者",
    s3_strat_4: "旅行创作者",
    s3_strat_5: "探店达人",
    s3_strat_6: "微型网红",
    s3_strat_7: "腰部网红",
    s3_month_title: "每月目标",
    s3_month_1: "20 个网红合作",
    s3_month_2: "每月发布 150+ 视频",
    s3_month_3: "TikTok · Instagram Reels · YouTube Shorts",
    s3_kpi_title: "关键绩效指标",
    s3_kpi1_value: "100 万",
    s3_kpi1_label: "每月曝光量",
    s3_kpi2_value: "20,000",
    s3_kpi2_label: "每月下载量",
    s3_kpi3_value: "< €1",
    s3_kpi3_label: "获客成本",
    s3_kpi4_value: "高",
    s3_kpi4_label: "互动率",

    s4_eyebrow: "支柱二 · 商户网络",
    s4_title: "我们最大的竞争优势",
    s4_lead:
      "与大多数 B2C 应用不同，ODY 已经拥有一张合作商户网络。每一位商户都成为真正的获客渠道。",
    s4_ch_title: "获客渠道",
    s4_ch_1: "会员忠诚度计划",
    s4_ch_2: "促销游戏（Promo Game）",
    s4_ch_3: "预订确认邮件",
    s4_ch_4: "订单确认邮件",
    s4_ch_5: "CRM 营销活动",
    s4_ch_6: "邮件营销",
    s4_ch_7: "推送通知",
    s4_ch_8: "二维码",
    s4_ch_9: "宣传单页",
    s4_ch_10: "店员推荐",
    s4_ch_11: "桌面展示牌",
    s4_ch_12: "收银小票",
    s4_funnel_title: "潜力测算",
    s4_funnel_base: "每商户平均客户数",
    s4_funnel_s1_label: "合作商户",
    s4_funnel_s2_label: "触达客户",
    s4_funnel_s3_label: "转化率",
    s4_funnel_s4_label: "新增 B2C 用户",
    s4_note:
      "这是一个极具性价比的渠道：商户与其客户之间已建立直接关系。",

    s5_eyebrow: "支柱三 · 活动与合作",
    s5_title: "通过打造难忘体验提升品牌知名度",
    s5_goal_title: "每月目标",
    s5_goal_1: "2 至 4 场大型活动",
    s5_goal_2: "10 个新的战略合作",
    s5_ev_title: "活动示例",
    s5_ev_1: "美食节",
    s5_ev_2: "早午餐周（Brunch Week）",
    s5_ev_3: "欢乐时光（Happy Hours）",
    s5_ev_4: "学生之夜",
    s5_ev_5: "城市探索路线",
    s5_ev_6: "内容创作者见面会",
    s5_pa_title: "战略合作",
    s5_pa_1: "高校",
    s5_pa_2: "酒店",
    s5_pa_3: "旅游局",
    s5_pa_4: "联合办公空间",
    s5_pa_5: "购物中心",
    s5_pa_6: "本地品牌",
    s5_pa_7: "活动主办方",
    s5_out_title: "每场活动都会产生",
    s5_out_1: "社交媒体内容",
    s5_out_2: "媒体报道",
    s5_out_3: "网红合作",
    s5_out_4: "用户原创内容（UGC）",
    s5_out_5: "新增下载",

    s6_eyebrow: "支柱四 · 推荐与口碑传播",
    s6_title: "最好的获客来自满意的用户",
    s6_lead: "奖励邀请亲友的用户。",
    s6_rw_title: "奖励",
    s6_rw_1: "经验值 XP",
    s6_rw_2: "优惠券",
    s6_rw_3: "积分",
    s6_rw_4: "专属奖励",
    s6_rw_5: "高端体验",
    s6_sh_title: "打造值得分享的产品",
    s6_sh_1: "专属优惠",
    s6_sh_2: "隐藏好店",
    s6_sh_3: "好友推荐",
    s6_sh_4: "共享心愿单",
    s6_sh_5: "团体活动",
    s6_goal_label: "目标",
    s6_goal_text: "20–30% 的新用户来自推荐。",

    s7_eyebrow: "支柱五 · 付费广告",
    s7_title: "为已验证的渠道加速",
    s7_lead:
      "自然增长始终是优先项。广告用于为已经跑通的渠道加速。",
    s7_pl_1: "Meta Ads",
    s7_pl_2: "TikTok Ads",
    s7_pl_3: "Google App Campaigns",
    s7_pl_4: "Apple Search Ads",
    s7_note:
      "只有当广告活动验证出正向投产比后，才会加大预算投入。",

    s8_eyebrow: "支柱六 · 内容与 SEO",
    s8_title: "ODY 不只是一个应用，更是一个媒体品牌",
    s8_lead:
      "每周持续产出内容，带来源源不断的自然流量，而不依赖付费广告。",
    s8_ct_title: "内容类型",
    s8_ct_1: "用户原创内容（UGC）",
    s8_ct_2: "本地推荐",
    s8_ct_3: "商户故事",
    s8_ct_4: "街区指南",
    s8_ct_5: "精选好店榜单",
    s8_seo_title: "SEO",
    s8_seo_1: "谷歌收录",
    s8_seo_2: "落地页",
    s8_seo_3: "本地 SEO",
    s8_seo_4: "分类页",
    s8_seo_5: "城市页",
    s8_goal_label: "目标",
    s8_goal_text: "在不依赖广告的情况下，带来源源不断的自然流量。",

    s9_eyebrow: "支柱七 · 社群运营",
    s9_title: "高互动社群是可持续的增长引擎",
    s9_act_title: "每日动作",
    s9_act_1: "回复每一条评论",
    s9_act_2: "回复每一条私信",
    s9_act_3: "转发用户内容",
    s9_act_4: "与创作者互动",
    s9_act_5: "突出展示商户",
    s9_act_6: "举办抽奖活动",
    s9_act_7: "发起社群挑战",
    s9_act_8: "发起投票",
    s9_act_9: "举办问答（Q&A）",
    s9_act_10: "展示社群成员",
    s9_act_11: "庆祝重要里程碑",
    s9_prog_title: "社群计划",
    s9_prog_1: "ODY 大使",
    s9_prog_2: "校园大使",
    s9_prog_3: "创作者计划",
    s9_prog_4: "VIP 社群",
    s9_prog_5: "内测用户",
    s9_com_title: "沟通触达",
    s9_com_1: "推送通知",
    s9_com_2: "每周通讯",
    s9_com_3: "社群动态",
    s9_com_4: "活动提醒",
    s9_goal_label: "目标",
    s9_goal_text: "把用户转化为真正的品牌大使。",

    s10_eyebrow: "产品驱动增长与持续优化",
    s10_title: "营销带来用户，产品留住用户。",
    s10_pri_title: "产品优先级",
    s10_pri_1: "更精准的推荐",
    s10_pri_2: "AI 个性化",
    s10_pri_3: "更顺畅的新手引导",
    s10_pri_4: "更强的搜索",
    s10_pri_5: "更多专属优惠",
    s10_pri_6: "更多游戏化",
    s10_pri_7: "优化忠诚度计划",
    s10_pri_8: "优化推荐机制",
    s10_pri_9: "合作商户质量",
    s10_pri_10: "持续优化用户体验",
    s10_opt_title: "持续优化 — 每月迭代",
    s10_opt_1: "分析用户行为",
    s10_opt_2: "优化新手引导",
    s10_opt_3: "提升留存",
    s10_opt_4: "提升互动",
    s10_opt_5: "上线新功能",
    s10_opt_6: "消除使用阻力",
    s10_outro:
      "优秀的产品会自然带来口碑传播，并长期持续地降低获客成本。",
  },
};

/* ------------------------------------------------------------------ */
/* Language switching engine                                          */
/* ------------------------------------------------------------------ */
const I18N_LANGS = {
  fr: { label: "Français", short: "FR" },
  en: { label: "English", short: "EN" },
  zh: { label: "中文", short: "中文" },
};

let currentLang = "fr";

function t(key) {
  const dict = I18N[currentLang] || I18N.fr;
  return dict[key] != null ? dict[key] : (I18N.fr[key] != null ? I18N.fr[key] : key);
}

function applyTranslations(lang) {
  if (!I18N[lang]) lang = "fr";
  currentLang = lang;

  document.documentElement.lang = lang;
  document.documentElement.classList.toggle("lang-zh", lang === "zh");

  // Text content
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  // Document title
  document.title = t("meta_title");

  // Update language selector display
  const cur = document.querySelector("[data-lang-current]");
  if (cur) cur.textContent = I18N_LANGS[lang].short;
  document.querySelectorAll("[data-lang-option]").forEach((opt) => {
    opt.classList.toggle("is-active", opt.getAttribute("data-lang-option") === lang);
  });

  try {
    localStorage.setItem("ody_lang", lang);
  } catch (e) {}

  // Notify any listeners (e.g. charts) to re-render translated labels
  document.dispatchEvent(new CustomEvent("ody:langchange", { detail: { lang } }));
}

function initLanguage() {
  let lang = "fr";
  // Priority: explicit ?lang= → saved preference → browser → FR default
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param && I18N[param]) {
      lang = param;
    } else {
      const saved = localStorage.getItem("ody_lang");
      if (saved && I18N[saved]) {
        lang = saved;
      } else {
        const nav = (navigator.language || "fr").slice(0, 2);
        if (I18N[nav]) lang = nav;
      }
    }
  } catch (e) {}
  applyTranslations(lang);
}
