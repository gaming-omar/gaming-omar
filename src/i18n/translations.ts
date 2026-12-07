import { Language } from '../types/game';

export interface TranslationBundle {
  brandName: string;
  tagline: string;
  scopeBadge: string;
  nav: {
    home: string;
    catalog: string;
    categories: string;
    popular: string;
    newReleases: string;
    recentlyUpdated: string;
    browseAction: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    featuredTag: string;
    searchPlaceholder: string;
    searchButton: string;
    clearSearch: string;
    liveCatalogPrefix: string;
    loadingCatalog: string;
    sampleModeWarning: string;
  };
  states: {
    loadingTitle: string;
    loadingBody: string;
    errorTitle: string;
    errorRetry: string;
    errorLoadSample: string;
    emptyTitle: string;
    emptyBody: string;
  };
  search: {
    resultsHeading: string;
    showingCount: string;
    noResultsTitle: string;
    noResultsBody: string;
    resetFilter: string;
    allGenres: string;
    genreLabel: string;
    modeLabel: string;
    modeAll: string;
    modeOnline: string;
    modeOffline: string;
    sortLabel: string;
    sortNewest: string;
    sortPopular: string;
    sortRating: string;
    loadMore: string;
  };
  pages: {
    catalogTitle: string;
    catalogSubtitle: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    genresCountLabel: string;
    browseGenreAction: string;
    noGenresTitle: string;
    noGenresBody: string;
  };
  sections: {
    popularTitle: string;
    popularSubtitle: string;
    newReleasesTitle: string;
    newReleasesSubtitle: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    recentlyUpdatedTitle: string;
    recentlyUpdatedSubtitle: string;
    gamesLabel: string;
    viewAllCatalog: string;
  };
  card: {
    sampleTag: string;
    ratingUnavailable: string;
    viewDetails: string;
    versionPrefix: string;
    addedPrefix: string;
    downloadsLabel: string;
    onlineLabel: string;
    offlineLabel: string;
  };
  modal: {
    close: string;
    loadingDetails: string;
    detailsError: string;
    retryDetails: string;
    categoryLabel: string;
    genreLabel: string;
    versionLabel: string;
    fileSizeLabel: string;
    ramLabel: string;
    gpuLabel: string;
    modeLabel: string;
    downloadsLabel: string;
    ratingLabel: string;
    addedDateLabel: string;
    screenshotsTitle: string;
    videoTrailer: string;
    downloadSectionTitle: string;
    primaryDownload: string;
    storageDownloadLabel: string;
    externalDownloadLabel: string;
    extraFilesTitle: string;
    mirrorsTitle: string;
    driveMirror: string;
    megaMirror: string;
    downloadUnavailable: string;
    installerWarningTitle: string;
    installerWarningBody: string;
    countdownTitle: string;
    countdownSeconds: string;
    countdownCancel: string;
    countdownStarted: string;
    sampleNoticeTitle: string;
    sampleNoticeBody: string;
  };
  legalModal: {
    aboutTitle: string;
    aboutBody: string;
    safetyTitle: string;
    safetyBody: string;
    distributionTitle: string;
    distributionBody: string;
    catalogTitle: string;
    catalogBody: string;
  };
  footer: {
    description: string;
    platformHeading: string;
    legalHeading: string;
    languageHeading: string;
    links: {
      popular: string;
      newReleases: string;
      categories: string;
      recentlyUpdated: string;
      about: string;
      safety: string;
      distribution: string;
      catalogStatus: string;
    };
    copyright: string;
    liveStatus: string;
    sampleStatus: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    brandName: 'GAMING OMAR',
    tagline: 'Your Android Gaming Universe',
    scopeBadge: 'Android Games Only',
    nav: {
      home: 'Home',
      catalog: 'Catalog',
      categories: 'Categories',
      popular: 'Popular',
      newReleases: 'New Releases',
      recentlyUpdated: 'Latest Catalog',
      browseAction: 'Search Games',
    },
    hero: {
      kicker: 'Android Games Only · Live Supabase Catalog',
      headline: 'Discover verified Android games built for mobile play.',
      subtitle:
        'Browse published Android releases, inspect device requirements and versions, and launch direct package downloads.',
      primaryCta: 'Explore Popular Games',
      secondaryCta: 'Browse Genres',
      featuredTag: 'Featured',
      searchPlaceholder: 'Search Android games by title, genre, version, or description...',
      searchButton: 'Search',
      clearSearch: 'Clear',
      liveCatalogPrefix: 'Published Android titles loaded:',
      loadingCatalog: 'Loading published Android games...',
      sampleModeWarning:
        'Sample Fallback Mode: Live database could not be reached. Displaying clearly labeled sample entries only.',
    },
    states: {
      loadingTitle: 'Loading Android catalog...',
      loadingBody: 'Fetching published titles from your Supabase database.',
      errorTitle: 'Could not reach the Supabase catalog',
      errorRetry: 'Retry Connection',
      errorLoadSample: 'Preview Sample Fallback',
      emptyTitle: 'No published games available',
      emptyBody: 'No rows with is_published = true were returned from the catalog.',
    },
    search: {
      resultsHeading: 'Catalog Explorer',
      showingCount: 'matching titles',
      noResultsTitle: 'No matching Android games found',
      noResultsBody:
        'Try another title keyword, clear the search bar, or reset the active filters.',
      resetFilter: 'Reset Filters',
      allGenres: 'All Genres',
      genreLabel: 'Genre',
      modeLabel: 'Mode',
      modeAll: 'All',
      modeOnline: 'Online',
      modeOffline: 'Offline',
      sortLabel: 'Sort by',
      sortNewest: 'Newest',
      sortPopular: 'Most Downloaded',
      sortRating: 'Highest Rated',
      loadMore: 'Load More Games',
    },
    pages: {
      catalogTitle: 'Android Games Catalog',
      catalogSubtitle:
        'Explore the complete published Android library with title-first search, genre filters, and play-mode sorting.',
      categoriesTitle: 'Game Categories',
      categoriesSubtitle:
        'All active Android genres in the live catalog. Select any genre to open the filtered Catalog.',
      genresCountLabel: 'active genres',
      browseGenreAction: 'Browse Genre',
      noGenresTitle: 'No genres found',
      noGenresBody: 'No genre metadata is currently available in the loaded catalog.',
    },
    sections: {
      popularTitle: 'Popular Games',
      popularSubtitle: 'Most downloaded Android titles from the live catalog.',
      newReleasesTitle: 'New Releases',
      newReleasesSubtitle: 'Most recently published Android games ordered by release timestamp.',
      categoriesTitle: 'Browse by Genre',
      categoriesSubtitle: 'Real genres and counts computed directly from published titles.',
      recentlyUpdatedTitle: 'Latest Builds & Versions',
      recentlyUpdatedSubtitle: 'Recent Android versions, file sizes, and RAM specs across the catalog.',
      gamesLabel: 'titles',
      viewAllCatalog: 'Browse Full Catalog',
    },
    card: {
      sampleTag: 'Sample Entry',
      ratingUnavailable: 'Unrated',
      viewDetails: 'Details',
      versionPrefix: '',
      addedPrefix: 'Added',
      downloadsLabel: 'downloads',
      onlineLabel: 'Online',
      offlineLabel: 'Offline',
    },
    modal: {
      close: 'Close',
      loadingDetails: 'Loading full game details...',
      detailsError: 'Unable to load full game details.',
      retryDetails: 'Retry',
      categoryLabel: 'Category',
      genreLabel: 'Genre',
      versionLabel: 'Version',
      fileSizeLabel: 'File Size',
      ramLabel: 'RAM Required',
      gpuLabel: 'GPU Compatibility',
      modeLabel: 'Play Mode',
      downloadsLabel: 'Downloads',
      ratingLabel: 'Rating',
      addedDateLabel: 'Published',
      screenshotsTitle: 'Screenshots',
      videoTrailer: 'Watch Gameplay Video',
      downloadSectionTitle: 'Download Package',
      primaryDownload: 'Download',
      storageDownloadLabel: 'Direct Storage Package',
      externalDownloadLabel: 'Primary Download',
      extraFilesTitle: 'Additional Files',
      mirrorsTitle: 'Alternative Mirrors',
      driveMirror: 'Google Drive Mirror',
      megaMirror: 'Mega Mirror',
      downloadUnavailable: 'Download not available',
      installerWarningTitle: 'Special Installer Required (.XAPK / .APKS)',
      installerWarningBody:
        'This package uses split APK / XAPK format. Install it using SAI (Split APKs Installer) or APKMirror Installer on Android.',
      countdownTitle: 'Preparing download...',
      countdownSeconds: 's remaining',
      countdownCancel: 'Cancel',
      countdownStarted: 'Download started. Download count refreshed from server.',
      sampleNoticeTitle: 'Sample Fallback Entry',
      sampleNoticeBody:
        'This item is shown from local sample fallback because Supabase could not be reached.',
    },
    legalModal: {
      aboutTitle: 'About GAMING OMAR',
      aboutBody:
        'GAMING OMAR is an Android-only gaming discovery and download platform connected to your Supabase catalog across English, French, and Arabic.',
      safetyTitle: 'Android Download Safety',
      safetyBody:
        'Only http/https package URLs stored in your database are accepted. Split packages (.xapk / .apks) automatically display an installer notice, and missing URLs show Download not available.',
      distributionTitle: 'Download Counting & Mirrors',
      distributionBody:
        'Downloads run a 7-second countdown with cancel support, record once per visitor per game per day via increment_mod_download, and refresh the exact server download count.',
      catalogTitle: 'Live Supabase Catalog',
      catalogBody:
        'Connected to the published mods table with 1,000-row pagination and live genre/search indexing.',
    },
    footer: {
      description:
        'Your Android Gaming Universe. Live Android catalog discovery, version tracking, and safe package downloads.',
      platformHeading: 'Discovery',
      legalHeading: 'Trust & Info',
      languageHeading: 'Language',
      links: {
        popular: 'Popular Games',
        newReleases: 'New Releases',
        categories: 'Genres',
        recentlyUpdated: 'Latest Builds',
        about: 'About Platform',
        safety: 'Download Safety',
        distribution: 'Download Policy',
        catalogStatus: 'Catalog Source',
      },
      copyright: '© 2026 GAMING OMAR. Android Games Only.',
      liveStatus: 'Connected to live Supabase catalog',
      sampleStatus: 'Sample fallback active (database unreachable)',
    },
  },
  fr: {
    brandName: 'GAMING OMAR',
    tagline: 'Votre Univers Gaming Android',
    scopeBadge: 'Jeux Android Uniquement',
    nav: {
      home: 'Accueil',
      catalog: 'Catalogue',
      categories: 'Catégories',
      popular: 'Populaires',
      newReleases: 'Nouveautés',
      recentlyUpdated: 'Versions',
      browseAction: 'Rechercher',
    },
    hero: {
      kicker: 'Jeux Android Uniquement · Catalogue Supabase en direct',
      headline: 'Découvrez des jeux Android vérifiés pour le jeu mobile.',
      subtitle:
        'Parcourez les titres Android publiés, consultez la RAM requise et la version, puis lancez vos téléchargements directement.',
      primaryCta: 'Explorer les populaires',
      secondaryCta: 'Parcourir les genres',
      featuredTag: 'Sélection',
      searchPlaceholder: 'Rechercher un jeu Android par titre, genre, version...',
      searchButton: 'Rechercher',
      clearSearch: 'Effacer',
      liveCatalogPrefix: 'Titres Android publiés chargés :',
      loadingCatalog: 'Chargement du catalogue Android...',
      sampleModeWarning:
        'Mode Exemple : la base Supabase est inaccessible. Des entrées exemples sont affichées.',
    },
    states: {
      loadingTitle: 'Chargement du catalogue Android...',
      loadingBody: 'Récupération des jeux publiés depuis Supabase.',
      errorTitle: 'Impossible de joindre le catalogue Supabase',
      errorRetry: 'Réessayer',
      errorLoadSample: 'Voir l’aperçu exemple',
      emptyTitle: 'Aucun jeu publié disponible',
      emptyBody: 'Aucune ligne avec is_published = true n’a été trouvée.',
    },
    search: {
      resultsHeading: 'Explorateur du catalogue',
      showingCount: 'titres correspondants',
      noResultsTitle: 'Aucun jeu Android trouvé',
      noResultsBody:
        'Essayez un autre mot-clé, videz la recherche ou réinitialisez les filtres actifs.',
      resetFilter: 'Réinitialiser',
      allGenres: 'Tous les genres',
      genreLabel: 'Genre',
      modeLabel: 'Mode',
      modeAll: 'Tous',
      modeOnline: 'En ligne',
      modeOffline: 'Hors ligne',
      sortLabel: 'Trier par',
      sortNewest: 'Plus récents',
      sortPopular: 'Plus téléchargés',
      sortRating: 'Mieux notés',
      loadMore: 'Charger plus de jeux',
    },
    pages: {
      catalogTitle: 'Catalogue de Jeux Android',
      catalogSubtitle:
        'Parcourez la bibliothèque Android complète avec recherche par titre, filtres de genre et mode de jeu.',
      categoriesTitle: 'Catégories de Jeux',
      categoriesSubtitle:
        'Tous les genres présents dans le catalogue en direct. Cliquez sur un genre pour filtrer le catalogue.',
      genresCountLabel: 'genres actifs',
      browseGenreAction: 'Explorer le genre',
      noGenresTitle: 'Aucun genre trouvé',
      noGenresBody: 'Aucune métadonnée de genre disponible dans le catalogue chargé.',
    },
    sections: {
      popularTitle: 'Jeux Populaires',
      popularSubtitle: 'Titres Android les plus téléchargés du catalogue en direct.',
      newReleasesTitle: 'Nouvelles Sorties',
      newReleasesSubtitle: 'Derniers jeux Android publiés par ordre chronologique.',
      categoriesTitle: 'Parcourir par Genre',
      categoriesSubtitle: 'Genres et compteurs calculés en temps réel depuis les jeux publiés.',
      recentlyUpdatedTitle: 'Dernières Versions',
      recentlyUpdatedSubtitle: 'Versions récentes, tailles de fichiers et RAM requise.',
      gamesLabel: 'titres',
      viewAllCatalog: 'Voir tout le catalogue',
    },
    card: {
      sampleTag: 'Exemple',
      ratingUnavailable: 'Non noté',
      viewDetails: 'Détails',
      versionPrefix: '',
      addedPrefix: 'Ajouté',
      downloadsLabel: 'téléchargements',
      onlineLabel: 'En ligne',
      offlineLabel: 'Hors ligne',
    },
    modal: {
      close: 'Fermer',
      loadingDetails: 'Chargement des détails complets...',
      detailsError: 'Impossible de charger les détails du jeu.',
      retryDetails: 'Réessayer',
      categoryLabel: 'Catégorie',
      genreLabel: 'Genre',
      versionLabel: 'Version',
      fileSizeLabel: 'Taille',
      ramLabel: 'RAM requise',
      gpuLabel: 'Compatibilité GPU',
      modeLabel: 'Mode',
      downloadsLabel: 'Téléchargements',
      ratingLabel: 'Note',
      addedDateLabel: 'Publié le',
      screenshotsTitle: 'Captures d’écran',
      videoTrailer: 'Voir la vidéo',
      downloadSectionTitle: 'Téléchargement',
      primaryDownload: 'Télécharger',
      storageDownloadLabel: 'Paquet Stockage Direct',
      externalDownloadLabel: 'Téléchargement Principal',
      extraFilesTitle: 'Fichiers supplémentaires',
      mirrorsTitle: 'Miroirs alternatifs',
      driveMirror: 'Miroir Google Drive',
      megaMirror: 'Miroir Mega',
      downloadUnavailable: 'Téléchargement indisponible',
      installerWarningTitle: 'Installateur spécial requis (.XAPK / .APKS)',
      installerWarningBody:
        'Ce fichier est au format XAPK/APKS. Utilisez SAI (Split APKs Installer) ou APKMirror Installer sur Android.',
      countdownTitle: 'Préparation du téléchargement...',
      countdownSeconds: 's restantes',
      countdownCancel: 'Annuler',
      countdownStarted: 'Téléchargement lancé. Compteur actualisé depuis le serveur.',
      sampleNoticeTitle: 'Entrée Exemple (Hors ligne)',
      sampleNoticeBody:
        'Cet élément provient des données exemples car Supabase est injoignable.',
    },
    legalModal: {
      aboutTitle: 'À propos de GAMING OMAR',
      aboutBody:
        'GAMING OMAR est une plateforme dédiée aux jeux Android connectée à votre catalogue Supabase en anglais, français et arabe.',
      safetyTitle: 'Sécurité des téléchargements',
      safetyBody:
        'Seules les URL http/https issues de la base sont acceptées. Les paquets .xapk/.apks affichent un avertissement d’installateur.',
      distributionTitle: 'Comptage & Miroirs',
      distributionBody:
        'Chaque téléchargement lance un compte à rebours de 7 secondes annulable, compte une fois par visiteur/jour via increment_mod_download et actualise le total réel.',
      catalogTitle: 'Source du catalogue',
      catalogBody:
        'Connecté à la table Supabase mods (lignes publiées uniquement) avec pagination par tranches de 1000.',
    },
    footer: {
      description:
        'Votre Univers Gaming Android. Catalogue en direct, versions vérifiées et téléchargements sécurisés.',
      platformHeading: 'Découverte',
      legalHeading: 'Confiance & Infos',
      languageHeading: 'Langue',
      links: {
        popular: 'Jeux Populaires',
        newReleases: 'Nouveautés',
        categories: 'Genres',
        recentlyUpdated: 'Dernières Versions',
        about: 'À propos',
        safety: 'Sécurité APK',
        distribution: 'Politique de téléchargement',
        catalogStatus: 'Source Catalogue',
      },
      copyright: '© 2026 GAMING OMAR. Jeux Android uniquement.',
      liveStatus: 'Connecté au catalogue Supabase en direct',
      sampleStatus: 'Mode exemple actif (base injoignable)',
    },
  },
  ar: {
    brandName: 'GAMING OMAR',
    tagline: 'عالمك لألعاب الأندرويد',
    scopeBadge: 'ألعاب أندرويد فقط',
    nav: {
      home: 'الرئيسية',
      catalog: 'الكتالوج',
      categories: 'الفئات',
      popular: 'الأكثر تحميلاً',
      newReleases: 'أحدث الألعاب',
      recentlyUpdated: 'الإصدارات',
      browseAction: 'بحث',
    },
    hero: {
      kicker: 'ألعاب أندرويد فقط · كتالوج Supabase المباشر',
      headline: 'اكتشف ألعاب أندرويد موثوقة ومصممة للعب على الهاتف.',
      subtitle:
        'تصفح الألعاب المنشورة، تحقق من متطلبات الذاكرة والإصدار، وابدأ التحميل المباشر بكل وضوح.',
      primaryCta: 'استكشاف الأكثر تحميلاً',
      secondaryCta: 'تصفح التصنيفات',
      featuredTag: 'مميز',
      searchPlaceholder: 'ابحث عن لعبة أندرويد بالاسم أو التصنيف أو الإصدار...',
      searchButton: 'بحث',
      clearSearch: 'مسح',
      liveCatalogPrefix: 'الألعاب المنشورة المحملة:',
      loadingCatalog: 'جارٍ تحميل كتالوج ألعاب الأندرويد...',
      sampleModeWarning:
        'وضع البيانات التجريبية: تعذّر الاتصال بقاعدة البيانات، يتم عرض بيانات تجريبية موضحة.',
    },
    states: {
      loadingTitle: 'جارٍ تحميل كتالوج الأندرويد...',
      loadingBody: 'يتم جلب الألعاب المنشورة من قاعدة بيانات Supabase.',
      errorTitle: 'تعذّر الاتصال بقاعدة بيانات Supabase',
      errorRetry: 'إعادة المحاولة',
      errorLoadSample: 'معاينة البيانات التجريبية',
      emptyTitle: 'لا توجد ألعاب منشورة حالياً',
      emptyBody: 'لم يتم العثور على صفوف منشورة في جدول الألعاب.',
    },
    search: {
      resultsHeading: 'نتائج استكشاف الكتالوج',
      showingCount: 'ألعاب مطابقة',
      noResultsTitle: 'لم يتم العثور على ألعاب مطابقة',
      noResultsBody: 'جرّب كلمة بحث أخرى أو امسح مربع البحث أو أعد ضبط الفلاتر النشطة.',
      resetFilter: 'إعادة ضبط الفلاتر',
      allGenres: 'كل التصنيفات',
      genreLabel: 'التصنيف',
      modeLabel: 'الوضع',
      modeAll: 'الكل',
      modeOnline: 'أونلاين',
      modeOffline: 'أوفلاين',
      sortLabel: 'ترتيب حسب',
      sortNewest: 'الأحدث',
      sortPopular: 'الأكثر تحميلاً',
      sortRating: 'الأعلى تقييماً',
      loadMore: 'عرض المزيد من الألعاب',
    },
    pages: {
      catalogTitle: 'كتالوج ألعاب الأندرويد',
      catalogSubtitle:
        'استعرض مكتبة الأندرويد المنشورة بالكامل مع البحث المرتب بالعنوان، وتصفية التصنيف، ووضع الاتصال.',
      categoriesTitle: 'فئات الألعاب',
      categoriesSubtitle:
        'جميع التصنيفات المتوفرة في الكتالوج المباشر. اختر أي تصنيف لفتح الكتالوج مصفّى.',
      genresCountLabel: 'تصنيفات نشطة',
      browseGenreAction: 'تصفح الفئة',
      noGenresTitle: 'لا توجد تصنيفات',
      noGenresBody: 'لا تتوفر بيانات تصنيفات في الكتالوج المحمّل حالياً.',
    },
    sections: {
      popularTitle: 'الألعاب الأكثر شعبية',
      popularSubtitle: 'أكثر ألعاب الأندرويد تحميلاً في الكتالوج المباشر.',
      newReleasesTitle: 'أحدث الإضافات',
      newReleasesSubtitle: 'أحدث الألعاب المنشورة مرتبة حسب تاريخ النشر.',
      categoriesTitle: 'التصفح حسب التصنيف',
      categoriesSubtitle: 'تصنيفات وأعداد حقيقية محسوبة مباشرة من الألعاب المنشورة.',
      recentlyUpdatedTitle: 'أحدث الإصدارات والملفات',
      recentlyUpdatedSubtitle: 'أرقام الإصدارات وأحجام الملفات ومتطلبات الرام للألعاب.',
      gamesLabel: 'ألعاب',
      viewAllCatalog: 'تصفح الكتالوج الكامل',
    },
    card: {
      sampleTag: 'بيانات تجريبية',
      ratingUnavailable: 'بدون تقييم',
      viewDetails: 'التفاصيل',
      versionPrefix: '',
      addedPrefix: 'أضيف في',
      downloadsLabel: 'تحميل',
      onlineLabel: 'أونلاين',
      offlineLabel: 'أوفلاين',
    },
    modal: {
      close: 'إغلاق',
      loadingDetails: 'جارٍ تحميل التفاصيل الكاملة...',
      detailsError: 'تعذّر تحميل تفاصيل اللعبة.',
      retryDetails: 'إعادة المحاولة',
      categoryLabel: 'الفئة',
      genreLabel: 'التصنيف',
      versionLabel: 'الإصدار',
      fileSizeLabel: 'حجم الملف',
      ramLabel: 'الرام المطلوب',
      gpuLabel: 'معالج الرسوميات',
      modeLabel: 'نمط اللعب',
      downloadsLabel: 'التحميلات',
      ratingLabel: 'التقييم',
      addedDateLabel: 'تاريخ النشر',
      screenshotsTitle: 'صور من داخل اللعبة',
      videoTrailer: 'مشاهدة فيديو اللعب',
      downloadSectionTitle: 'روابط التحميل',
      primaryDownload: 'تحميل',
      storageDownloadLabel: 'تحميل مباشر من الخادم',
      externalDownloadLabel: 'رابط التحميل الأساسي',
      extraFilesTitle: 'ملفات إضافية',
      mirrorsTitle: 'روابط بديلة',
      driveMirror: 'رابط Google Drive',
      megaMirror: 'رابط Mega',
      downloadUnavailable: 'التحميل غير متاح',
      installerWarningTitle: 'يتطلب مثبت حزم خاص (.XAPK / .APKS)',
      installerWarningBody:
        'هذا الملف بصيغة حزمة مقسمة (.xapk أو .apks). يرجى تثبيته عبر تطبيق SAI أو APKMirror Installer على أندرويد.',
      countdownTitle: 'جارٍ تجهيز رابط التحميل...',
      countdownSeconds: 'ث متبقية',
      countdownCancel: 'إلغاء',
      countdownStarted: 'بدأ التحميل وتم تحديث عداد التحميلات من الخادم.',
      sampleNoticeTitle: 'بيانات تجريبية احتياطية',
      sampleNoticeBody: 'هذا العنصر من البيانات التجريبية بسبب تعذّر الاتصال بقاعدة البيانات.',
    },
    legalModal: {
      aboutTitle: 'حول GAMING OMAR',
      aboutBody:
        'منصة GAMING OMAR مخصصة لاكتشاف وتحميل ألعاب الأندرويد فقط ومرتبطة مباشرة بقاعدة بيانات Supabase.',
      safetyTitle: 'أمان التحميل',
      safetyBody:
        'يتم قبول روابط http/https الصالحة فقط، مع تنبيه تلقائي لملفات .xapk و .apks وإخفاء أزرار التحميل عند عدم توفر رابط.',
      distributionTitle: 'احتساب التحميلات والروابط',
      distributionBody:
        'يبدأ عد تنازلي لمدة 7 ثوانٍ مع إمكانية الإلغاء، ثم يُسجل التحميل مرة واحدة يومياً لكل زائر عبر increment_mod_download ويُحدّث العدد الحقيقي.',
      catalogTitle: 'مصدر الكتالوج المباشر',
      catalogBody:
        'متصل بجدول الألعاب المنشورة مع تقسيم الصفحات كل 1000 صف وفهرسة فورية للبحث والتصنيفات.',
    },
    footer: {
      description:
        'عالمك لألعاب الأندرويد. كتالوج مباشر، تفاصيل إصدارات واضحة، وتجربة تحميل منظمة.',
      platformHeading: 'الاستكشاف',
      legalHeading: 'الأمان والمعلومات',
      languageHeading: 'اللغة',
      links: {
        popular: 'الأكثر تحميلاً',
        newReleases: 'أحدث الألعاب',
        categories: 'التصنيفات',
        recentlyUpdated: 'أحدث الإصدارات',
        about: 'عن المنصة',
        safety: 'أمان التحميل',
        distribution: 'آلية التحميل',
        catalogStatus: 'مصدر الكتالوج',
      },
      copyright: '© 2026 GAMING OMAR. ألعاب أندرويد فقط.',
      liveStatus: 'متصل بكتالوج Supabase المباشر',
      sampleStatus: 'الوضع التجريبي نشط (تعذّر الاتصال)',
    },
  },
};
