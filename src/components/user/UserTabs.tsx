import Link from "next/link";

const TABS = [
  { key: "list", label: "List" },
  { key: "create", label: "Create" },
  { key: "edit", label: "Edit" },
] as const;

const navStyle = {
  display: "flex",
  gap: 4,
  borderBottom: "1px solid #333",
  marginBottom: 16,
};
const linkBase = {
  padding: "8px 16px",
  textDecoration: "none",
  color: "inherit",
};
const activeLinkStyle = {
  ...linkBase,
  borderBottom: "2px solid dodgerblue",
  fontWeight: 600,
};
const inactiveLinkStyle = {
  ...linkBase,
  borderBottom: "2px solid transparent",
  fontWeight: 400,
};

const UserTabs = ({ active }: { active: string }) => {
  return (
    <nav style={navStyle}>
      {TABS.map((t) => (
        <Link
          key={t.key}
          href={`?tab=${t.key}`}
          style={active === t.key ? activeLinkStyle : inactiveLinkStyle}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
};

export default UserTabs;
