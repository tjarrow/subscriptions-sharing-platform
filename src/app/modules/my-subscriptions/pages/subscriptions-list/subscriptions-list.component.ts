import { Component, OnDestroy, OnInit } from '@angular/core';
import { Select, Store } from "@ngxs/store";
import { ActivatedRoute, Router } from "@angular/router";
import { Subscription } from "@core/models/subscription.model";
import { AppGetterState } from "@store/app/app-getter.state";
import { Observable, Subject } from "rxjs";
import { GetSubscriptions } from "@store/app/app.actions";
import { mergeMap, takeUntil } from "rxjs/operators";

@Component({
  selector: 'app-subscriptions-list',
  templateUrl: './subscriptions-list.component.html',
  styleUrls: ['./subscriptions-list.component.scss']
})
export class SubscriptionsListComponent implements OnInit, OnDestroy {
  public subscriptions: Subscription[];
  public alive$: Subject<void> = new Subject();

  @Select(AppGetterState.isSubscriptionsLoading) isLoading$: Observable<boolean>;
  @Select(AppGetterState.subscriptionsLoadedError) subscriptionLoadedError$: Observable<any>;

  constructor(private store: Store) { }

  ngOnInit(): void {
    this.store.dispatch(new GetSubscriptions())
      .pipe(
        takeUntil(this.alive$),
        mergeMap(() => this.store.select(AppGetterState.subscriptionsInfo))
      ).subscribe((subscriptions: Subscription[]) => {
      this.subscriptions = subscriptions;
    });
  }

  ngOnDestroy(): void {
    this.alive$.next();
    this.alive$.complete();
  }

}
