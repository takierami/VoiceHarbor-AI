export function Integrations() {
  return (
    <section className="wrap block-space grid gap-9 border-b lg:grid-cols-2">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">
          Will it work with my software?
        </h2>
        <p className="lead">
          Bring your CRM and calendar to the demo. Check whether your plan
          offers a direct connection, needs custom automation or requires a
          manual callback. Only rely on a connection after testing it.
        </p>
      </div>
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">
          What happens to caller information?
        </h2>
        <p className="lead">
          Decide which fields are necessary, who can access them and where to
          send them. Confirm storage, deletion and any recording consent
          requirements before sharing caller data.
        </p>
      </div>
    </section>
  );
}
