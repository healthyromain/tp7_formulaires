export enum MeteoCondition {
  Rain = "Rain",
  Cloud = "Cloud",
  Sun = "Sun"
}

export type MeteoData = {
  temperature: number
  condition: MeteoCondition
  date: Date
}
