import { Suspense } from "react";
import { getUsers } from "@/data/users";
import ToastFromParams from "@/components/common/ToastFromParams";
import UserTabs from "@/components/user/UserTabs";
import UserList from "@/components/user/UserList";
import UserCreateForm from "@/components/user/UserCreateForm";
import UserEditForm from "@/components/user/UserEditForm";

type Tab = "list" | "create" | "edit";

const UsersPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ tab?: Tab }>;
}) => {
  const { tab = "list" } = await searchParams;
  const items = await getUsers();

  return (
    <section>
      <Suspense fallback={null}>
        <ToastFromParams />
      </Suspense>

      <h1>Users crud demo</h1>

      <UserTabs active={tab} />

      {tab === "list" && <UserList items={items} />}
      {tab === "create" && <UserCreateForm />}
      {tab === "edit" && <UserEditForm items={items} />}
    </section>
  );
};

export default UsersPage;
