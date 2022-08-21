import { Component, OnDestroy, OnInit } from '@angular/core';
import { Select, Store } from "@ngxs/store";
import { Subscription } from "@core/models/subscription.model";
import { AppGetterState } from "@store/app/app-getter.state";
import { Observable, Subject } from "rxjs";
import { GetSubscriptions } from "@store/app/app.actions";
import { mergeMap, takeUntil } from "rxjs/operators";
import { environment } from "../../../../../environments/environment";
import { Offer, OfferService } from "@core/models/offers.model";
import { SubscriptionOffer } from "@core/models/subscription-offer.model";
import { ModalPath } from "@core/modal/modal-routes.model";
import { ModalService } from "@shared/services/modal/modal.service";
import { SubscriptionSlot } from "@core/models/subscription-slot.model";
import { AuthGetterState } from "@store/auth/auth-getter.state";
import { Router } from "@angular/router";

@Component({
  selector: 'app-subscriptions-list',
  templateUrl: './subscriptions-list.component.html',
  styleUrls: ['./subscriptions-list.component.scss']
})
export class SubscriptionsListComponent implements OnInit, OnDestroy {
  public subscriptions: Subscription[];
  public serviceName: string;
  public slotId: number;
  public cardId: number;
  public subscriptionOffers: SubscriptionOffer[];
  public alive$: Subject<void> = new Subject();

  @Select(AppGetterState.isSubscriptionsLoading) isLoading$: Observable<boolean>;
  @Select(AppGetterState.subscriptionsLoadedError) subscriptionLoadedError$: Observable<any>;
  @Select(AuthGetterState.isAuthenticated) isAuthenticated$: Observable<boolean>;

  constructor(private store: Store,
              private modalService: ModalService,
              private router: Router) { }

  ngOnInit(): void {
    this.store.dispatch(new GetSubscriptions())
      .pipe(
        takeUntil(this.alive$),
        mergeMap(() => this.store.select(AppGetterState.subscriptionsInfo))
      ).subscribe((subscriptionsWithOffers) => {
      this.subscriptionOffers = subscriptionsWithOffers[0]
      this.subscriptions = subscriptionsWithOffers[1];
    });
  }

  getOfferServiceImg(service: OfferService) {
    if (service.logoId) {
      return `${environment.apiUrl}/users/logo/${service.logoId}`;
    }
    return `assets/images/services/${service.name.toLowerCase()}.svg`;
  }

  getSubServicePrice(offer: Offer | SubscriptionOffer) {
    return offer.plan.buyerCostPrice / 100;
  }

  openCancelSubscriptionModal(id, itemType) {
    this.modalService.openModal$(ModalPath.CancelSubscription, 'Cancel a subscription');
    this.modalService.getDataForCancelSubscriptionOrOffer(id, itemType);
  }

  displayCurrentNumberOfSubscribers(slots: SubscriptionSlot[]) {
    const subscribersNum = slots.length;
    if (subscribersNum > 4) {
      return '4';
    }
    return `${subscribersNum}`;
  }

  getSubscriberName(slot) {
    const currentUserEmail = JSON.parse(localStorage.getItem('auth.email'));
    if (slot.buyer) {
      if (slot.buyer.email == currentUserEmail) {
        return `It is mine`;
      }
      const lastNameLetter = slot.buyer.last_name[0];
      return `${slot.buyer.first_name} ${lastNameLetter}`;
    }
  }

  navigateToMarket() {
    this.router.navigate(['/market'])
  }

  showCurrentSubscriberName(slotIdx, cardIdx) {
     this.slotId = slotIdx;
     this.cardId = cardIdx;
  }

  getSubscriberImg(slot) {
    if (slot.buyer && slot.buyer.logoUrl) {
      return slot.buyer.logoUrl
    } else {
      return 'https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg'
    }
  }

  getSubscriptionStatus(status) {
    switch (status) {
      case 1:
        return 'Pending';
      case 2:
        return 'Active';
      case 3:
        return 'Cancelled';
      case 4:
        return 'On Hold'
    }
  }

  ngOnDestroy(): void {
    this.alive$.next();
    this.alive$.complete();
  }

}
