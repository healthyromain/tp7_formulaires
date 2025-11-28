import { MeteoData, MeteoCondition } from './types'
import { Cloud, Sun, CloudRain } from '@phosphor-icons/react'

type Props = {
  data: MeteoData
}

export default function MeteoCard({ data }: Props) {
  let icon = null
  if (data.condition === MeteoCondition.Sun) icon = <Sun size={32} color="#fbbf24" />;
  if (data.condition === MeteoCondition.Cloud) icon = <Cloud size={32} color="#64748b" />;
  if (data.condition === MeteoCondition.Rain) icon = <CloudRain size={32} color="#38bdf8" />;

  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "1rem",
      minWidth: "120px",
      textAlign: "center",
      background: "#f9fafb"
    }}>
      <div>{icon}</div>
      <div style={{ fontWeight: "bold", fontSize: "1.2rem" }}>{data.temperature}°C</div>
      <div style={{ color: "#6b7280" }}>{data.date.toLocaleDateString()}</div>
    </div>
  )
}
