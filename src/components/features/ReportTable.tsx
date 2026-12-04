interface Props {columns:string[];rows:string[][];}
export default function ReportTable({columns,rows}:Props){return <table className="report-table"><thead><tr>{columns.map((c,i)=><th key={i}>{c}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody></table>;}
