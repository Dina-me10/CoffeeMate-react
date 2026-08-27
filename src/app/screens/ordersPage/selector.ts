import { createSelector } from "@reduxjs/toolkit";

const selectOrdersPage = (state: any) => state.ordersPage;

export const retrievePausedOrders = createSelector(selectOrdersPage, (ordersPage) => ordersPage.pausedOrders);
export const retrieveProcessOrders = createSelector(selectOrdersPage, (ordersPage) => ordersPage.processOrders);
export const retrieveFinishedOrders = createSelector(selectOrdersPage, (ordersPage) => ordersPage.finishedOrders);
