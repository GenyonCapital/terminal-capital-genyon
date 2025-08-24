export default function Page() {
  return (
    <div>
      <h1>Volume Spikes</h1>
      <div className="panel">
        <p>Rule: Price &plusmn;8% since open AND Volume &gt; 200% of 30d. Actions: Buy 1st tranche / Ignore.</p>
      </div>
    </div>
  )
}
