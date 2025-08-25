import { Component } from '@angular/core';
import { StatsComponent } from "./stats/stats.component";
import { OrderStaticsComponent } from "./order-statics/order-statics.component";
import { StatisticsComponent } from "./statistics/statistics.component";
import { TotalRevenueComponent } from "./total-revenue/total-revenue.component";
import { Stats2Component } from "./stats2/stats2.component";
import { BrandListingComponent } from "./brand-listing/brand-listing.component";
import { TopSellingproductComponent } from "./top-sellingproduct/top-sellingproduct.component";

@Component({
  selector: 'app-dashboard',
  imports: [StatsComponent, OrderStaticsComponent, StatisticsComponent, TotalRevenueComponent, Stats2Component, BrandListingComponent, TopSellingproductComponent],
  templateUrl: './dashboard.component.html',
  styles: ``
})
export class DashboardComponent {
  title = "Dashboard"
}
