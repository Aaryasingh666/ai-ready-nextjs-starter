import Link from "next/link";
import type { User } from "@/types/user";
import EmptyState from "@/components/common/EmptyState";
import DeleteButton from "@/components/common/DeleteButton";
import { deleteUserAction } from "@/actions/users";

const listStyle = {
  listStyle: "none",
  display: "grid",
  gap: 12,
};
const itemStyle = {
  padding: 12,
  border: "1px solid #333",
  borderRadius: 8,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 12,
};
const metaStyle = {
  fontSize: 14,
  opacity: 0.7,
};

const linkStyle = { color: "inherit", textDecoration: "none" }

const UserList = ({ items }: { items: User[] }) => {
  if (items.length === 0) {
    return <EmptyState icon="📭" title="No users found" />;
  }

  return (
    <ul style={listStyle}>
      {items.map((item) => (
        <li key={item.id} style={itemStyle}>
          <div>
            <Link
            href={`/users/${item.id}/opengraph-image`}
            style={linkStyle}>
            <strong>{item.name}</strong>
            </Link>
            <div style={metaStyle}>{item.email}</div>
          </div>
          <DeleteButton
            onDelete={deleteUserAction.bind(null, item.id)}
            confirmMessage="Delete this item?"
            successMessage="User deleted (demo — not persisted)"
          />
        </li>
      ))}
    </ul>
  );
};

export default UserList;