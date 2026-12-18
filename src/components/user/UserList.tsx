import Link from "next/link";
import type { User } from "@/types/user";
import EmptyState from "@/components/common/EmptyState";
import DeleteButton from "@/components/common/DeleteButton";
import { deleteUserAction } from "@/actions/users";

const UserList = ({ items }: { items: User[] }) => {
  if (items.length === 0) {
    return <EmptyState icon="📭" title="No users found" />;
  }

  return (
    <ul style={styleUl}>
      {items.map((item) => (
        <li key={item.id} style={styleLi} >
          <div>
            <Link
              href={`/users/${item.id}`}
              style={{ color: "inherit", textDecoration: "none" }}
            >
              <strong>{item.name}</strong>
            </Link>
            <div style={{ fontSize: 14, opacity: 0.7 }}>{item.email}</div>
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
}

const styleUl = { listStyle: "none", display: "grid", gap: 12 }

const styleLi = { padding: 12, border: "1px solid #333", borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }

export default UserList