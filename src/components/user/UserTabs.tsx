import Link from "next/link";

const TABS = [
  { key: "list", label: "List" },
  { key: "create", label: "Create" },
  { key: "edit", label: "Edit" },
] as const;

const UserTabs = ({ active }: { active: string }) => {
  return (
    <nav style={{ display: "flex", gap: 4, borderBottom: "1px solid #333", marginBottom: 16 }} >
      {TABS.map((t) => (
        <Link key={t.key} href={`?tab=${t.key}`} style={{padding: "8px 16px",textDecoration: "none",color: "inherit", borderBottom: active === t.key ? "2px solid dodgerblue" : "2px solid transparent", fontWeight: active === t.key ? 600 : 400 }} >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}

export default UserTabs