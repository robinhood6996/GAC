/* Loading state: a skeleton in the shape of a page head and a table. */
export default function AdminLoading() {
  return (
    <div className="adm-form" aria-busy="true" aria-label="Loading">
      <span className="adm-skel" style={{ height: 30, width: 260 }} />
      <section className="adm-panel">
        <div className="adm-panel__body">
          {Array.from({ length: 6 }, (_, i) => <span key={i} className="adm-skel" style={{ height: 18, width: `${90 - i * 7}%` }} />)}
        </div>
      </section>
    </div>
  );
}
