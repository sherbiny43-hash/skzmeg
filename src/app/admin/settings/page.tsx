export default function AdminSettingsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl text-bone uppercase tracking-tight mb-2">
        Settings
      </h1>
      <p className="text-ash text-sm mb-10">
        Store-wide configuration.
      </p>

      <div className="border border-line divide-y divide-line max-w-xl">
        <SettingRow
          label="Store Name"
          value="SKZM"
          note="Change in src/app/layout.tsx metadata"
        />
        <SettingRow
          label="Currency"
          value="EGP"
          note="Change in src/lib/format.ts"
        />
        <SettingRow
          label="Support Email"
          value="support@skzm.com"
          note="Change in src/app/contact/page.tsx"
        />
        <SettingRow
          label="Instagram"
          value="instagram.com/skzm"
          note="Change in Navbar.tsx and Footer.tsx"
        />
        <SettingRow
          label="TikTok"
          value="tiktok.com/@skzm"
          note="Change in Navbar.tsx and Footer.tsx"
        />
        <SettingRow
          label="Admin Password"
          value="Set via NEXT_PUBLIC_ADMIN_PASSWORD"
          note="Set in your hosting provider's environment variables"
        />
      </div>

      <p className="text-ash text-sm mt-8 max-w-xl leading-relaxed">
        These settings currently live directly in the code rather than a
        database, so changing them means editing the file noted next to each
        one and redeploying. Once a database is connected, this page can
        become fully editable.
      </p>
    </div>
  );
}

function SettingRow({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-ash">{label}</p>
        <p className="text-sm text-bone mt-1">{value}</p>
      </div>
      <p className="text-xs text-ash sm:text-right">{note}</p>
    </div>
  );
}
