import { updateUserBanAction } from "@/actions/update-user-ban";
import { updateUserRoleAction } from "@/actions/update-user-role";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { listAdminUsers } from "@/db/queries/admin-users";
import type { AppLocale } from "@/routes";

type AdminUserRow = Awaited<ReturnType<typeof listAdminUsers>>["rows"][number];

interface AdminUsersTableCopy {
  email: string;
  role: string;
  status: string;
  subscription: string;
  credits: string;
  createdAt: string;
  verified: string;
  unverified: string;
  banned: string;
  active: string;
  noSubscription: string;
  saveRole: string;
  ban: string;
  unban: string;
  banReasonPlaceholder: string;
  empty: string;
}

interface AdminUsersTableProps {
  locale: AppLocale;
  users: AdminUserRow[];
  copy: AdminUsersTableCopy;
}

export function AdminUsersTable({ locale, users, copy }: AdminUsersTableProps) {
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
  });

  if (users.length === 0) {
    return (
      <div className="border-border text-muted-foreground rounded-lg border p-8 text-sm">
        {copy.empty}
      </div>
    );
  }

  return (
    <div className="border-border overflow-x-auto rounded-lg border">
      <table className="w-full min-w-[960px] text-sm">
        <thead className="bg-muted text-muted-foreground">
          <tr>
            <th className="px-4 py-3 text-left font-medium">{copy.email}</th>
            <th className="px-4 py-3 text-left font-medium">{copy.role}</th>
            <th className="px-4 py-3 text-left font-medium">{copy.status}</th>
            <th className="px-4 py-3 text-left font-medium">
              {copy.subscription}
            </th>
            <th className="px-4 py-3 text-left font-medium">{copy.credits}</th>
            <th className="px-4 py-3 text-left font-medium">
              {copy.createdAt}
            </th>
            <th className="px-4 py-3 text-right font-medium"></th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-border border-t">
              <td className="px-4 py-4">
                <div className="font-medium">{user.email}</div>
                <div className="text-muted-foreground">
                  {user.name || user.id}
                </div>
              </td>
              <td className="px-4 py-4">
                <form action={updateUserRoleAction} className="flex gap-2">
                  <input type="hidden" name="userId" value={user.id} />
                  <input type="hidden" name="locale" value={locale} />
                  <select
                    name="role"
                    defaultValue={user.role}
                    className="border-input bg-background h-9 rounded-md border px-3 text-sm"
                  >
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
                  <Button size="sm" variant="outline" type="submit">
                    {copy.saveRole}
                  </Button>
                </form>
              </td>
              <td className="space-y-2 px-4 py-4">
                <Badge variant={user.emailVerified ? "secondary" : "outline"}>
                  {user.emailVerified ? copy.verified : copy.unverified}
                </Badge>
                <Badge variant={user.banned ? "destructive" : "secondary"}>
                  {user.banned ? copy.banned : copy.active}
                </Badge>
              </td>
              <td className="px-4 py-4">
                {user.subscriptionStatus ?? copy.noSubscription}
              </td>
              <td className="px-4 py-4">{user.credits ?? 0}</td>
              <td className="px-4 py-4">
                {dateFormatter.format(user.createdAt)}
              </td>
              <td className="px-4 py-4">
                <form
                  action={updateUserBanAction}
                  className="ml-auto flex max-w-xs justify-end gap-2"
                >
                  <input type="hidden" name="userId" value={user.id} />
                  <input type="hidden" name="locale" value={locale} />
                  <input
                    type="hidden"
                    name="banned"
                    value={user.banned ? "false" : "true"}
                  />
                  {!user.banned ? (
                    <Input
                      name="banReason"
                      placeholder={copy.banReasonPlaceholder}
                      className="h-8"
                    />
                  ) : null}
                  <Button
                    size="sm"
                    variant={user.banned ? "secondary" : "destructive"}
                    type="submit"
                  >
                    {user.banned ? copy.unban : copy.ban}
                  </Button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
