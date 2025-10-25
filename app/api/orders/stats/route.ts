import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    // Get today's stats
    const todayStats = await query(
      `SELECT 
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
      FROM orders
      WHERE DATE(created_at) = CURRENT_DATE`,
    )

    // Get last 7 days stats
    const last7DaysStats = await query(
      `SELECT 
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
      FROM orders
      WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'`,
    )

    // Get last 30 days stats
    const last30DaysStats = await query(
      `SELECT 
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
      FROM orders
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'`,
    )

    // Get all time stats
    const allTimeStats = await query(
      `SELECT 
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
      FROM orders`,
    )

    // Get daily stats for chart (last 30 days)
    const dailyStats = await query(
      `SELECT 
        DATE(created_at) as date,
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
      FROM orders
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
      GROUP BY DATE(created_at)
      ORDER BY date ASC`,
    )

    return NextResponse.json({
      today: {
        count: Number.parseInt(todayStats[0]?.count || "0"),
        total: Number.parseFloat(todayStats[0]?.total || "0"),
      },
      last7Days: {
        count: Number.parseInt(last7DaysStats[0]?.count || "0"),
        total: Number.parseFloat(last7DaysStats[0]?.total || "0"),
      },
      last30Days: {
        count: Number.parseInt(last30DaysStats[0]?.count || "0"),
        total: Number.parseFloat(last30DaysStats[0]?.total || "0"),
      },
      allTime: {
        count: Number.parseInt(allTimeStats[0]?.count || "0"),
        total: Number.parseFloat(allTimeStats[0]?.total || "0"),
      },
      dailyStats: dailyStats.map((stat) => ({
        date: stat.date,
        count: Number.parseInt(stat.count),
        total: Number.parseFloat(stat.total),
      })),
    })
  } catch (error) {
    console.error("[v0] Error fetching order stats:", error)
    return NextResponse.json({ error: "Failed to fetch order stats" }, { status: 500 })
  }
}
