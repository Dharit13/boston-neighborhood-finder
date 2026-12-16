import { gasRegion, getGas, getWeather } from "@/lib/today";

export async function GET() {
  const [weather, gas] = await Promise.all([getWeather(), getGas()]);
  return Response.json({
    temperatureF: weather?.temperatureF ?? null,
    weatherTime: weather?.weatherTime,
    gasPrice: gas?.gasPrice ?? null,
    gasDate: gas?.gasDate,
    gasRegion,
  }, {
    headers: { "Cache-Control": "public, max-age=60, s-maxage=300" },
  });
}
