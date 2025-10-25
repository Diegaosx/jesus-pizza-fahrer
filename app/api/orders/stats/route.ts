import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    console.log("[v0] Fetching order stats...")
    console.log("[v0] Server time:", new Date().toISOString())

    const allOrders = await query(
      `SELECT id, order_number, created_at, total_amount 
       FROM orders 
       ORDER BY created_at DESC`,
    )
    console.log("[v0] All orders in database:", JSON.stringify(allOrders, null, 2))

    const currentDateCheck = await query(`SELECT CURRENT_DATE, NOW()`)
    console.log("[v0] Database CURRENT_DATE:", currentDateCheck[0])

    // Get today's stats
    const todayStats = await query(
      `SELECT 
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
      FROM orders
      WHERE DATE(created_at) = CURRENT_DATE`,
    )
    console.log("[v0] Today stats:", todayStats[0])

    // Get last 7 days stats
    const last7DaysStats = await query(
      `SELECT 
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
      FROM orders
      WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'`,
    )
    console.log("[v0] Last 7 days stats:", last7DaysStats[0])

    // Get last 30 days stats
    const last30DaysStats = await query(
      `SELECT 
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
      FROM orders
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'`,
    )
    console.log("[v0] Last 30 days stats:", last30DaysStats[0])

    // Get all time stats
    const allTimeStats = await query(
      `SELECT 
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
      FROM orders`,
    )
    console.log("[v0] All time stats:", allTimeStats[0])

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
    console.log("[v0] Daily stats:", JSON.stringify(dailyStats, null, 2))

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
