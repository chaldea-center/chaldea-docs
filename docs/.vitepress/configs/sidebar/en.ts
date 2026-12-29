import type { DefaultTheme } from 'vitepress'

export const sidebarEn: DefaultTheme.Sidebar = {
  '/guide/': [
    {
      text: 'Chaldea',
      base: '/guide/',
      items: [
        { text: 'About Chaldea', link: '/' },
        { text: 'Help Translation', link: 'translation' },
        { text: 'Donation', link: 'donation' },
        { text: 'Install', link: 'install' },
        { text: 'FGO APK', link: 'fgo_apk' },
        { text: 'Contact Us', link: 'contact' },
        { text: 'FAQ', link: 'faq' },
      ],
    },
    {
      text: 'Manual',
      base: '/guide/',
      items: [
        { text: 'Import Data', link: 'import_data' },
        {
          text: 'Import HTTPS Response',
          collapsed: true,
          base: '/guide/import_https/',
          items: [
            { text: 'About HTTPS Sniffing', link: '/' },
            { text: 'Login via Transfer File (JP/NA)', link: 'authfile_login' },
            { text: 'Reqable', link: 'reqable' },
            { text: 'Stream-iOS', link: 'stream' },
            { text: 'mitmproxy', link: 'mitmproxy' },
            { text: 'mitmproxy (MuMu 12)', link: 'mitmproxy_mumu12' },
            {
              text: 'mitmproxy (MuMu 12 / Android 15)',
              link: 'mitmproxy_mumu12_Android15',
            },
            { text: 'Charles', link: 'charles' },
            { text: 'Transfer Data', link: 'transfer_data' },
            { text: 'Gacha Statistics', link: 'gacha_stat' },
          ],
        },
        { text: 'Servant Planning', link: 'servant_plan' },
        { text: 'Event Planning', link: 'events' },
        { text: 'Items', link: 'items' },
        { text: 'Free Quest Solver', link: 'free_calculator' },
        { text: 'SQ Planning', link: 'sq_plan' },
        { text: 'Master Mission', link: 'master_mission' },
        { text: 'Summon/Gacha', link: 'summon' },
        { text: 'Statistics', link: 'game_statistics' },
        { text: 'Buff Filter', link: 'buff_filter' },
        { text: 'Search and Filters', link: 'search_filter' },
        { text: 'App Settings', link: 'app_setting' },
        { text: 'Fate/Freedom Order', link: 'freedom_order' },
        { text: 'LOSTROOM', link: 'lostroom' },
      ],
    },
    {
      text: 'Misc',
      base: '/guide/',
      items: [
        { text: 'Tools', link: 'tools' },
        { text: 'References', link: 'references' },
        { text: 'Privacy Policy', link: 'privacy' },
        { text: 'Third-party SDK List', link: 'third-party-sdks' },
      ],
    },
  ],
  '/laplace/': [
    {
      text: 'Laplace',
      base: '/laplace/',
      items: [
        { text: '3T Simulator', link: '/' },
        { text: 'Team Setup', link: 'team' },
        { text: 'Battle Simulation', link: 'battle' },
        { text: 'NP Damage Ranking', link: 'np_dmg_ranking' },
        { text: 'FAQ', link: 'faq' },
        { text: 'Bugs', link: 'bugs' },
        { text: 'Dev Notes', link: 'notes' },
      ],
    },
  ],
}
