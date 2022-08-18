import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubscriptionsListComponent } from './pages/subscriptions-list/subscriptions-list.component';
import { SharedModule } from "@shared/shared.module";
import {MySubscriptionsRoutingModule} from "./my-subscriptions-routing.module";



@NgModule({
  declarations: [SubscriptionsListComponent],
  imports: [
    CommonModule,
    SharedModule,
    MySubscriptionsRoutingModule
  ]
})
export class MySubscriptionsModule { }
