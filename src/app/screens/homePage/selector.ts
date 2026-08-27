import { createSelector } from "@reduxjs/toolkit";

const selectHomePage = (state: any) => state.homePage;

export const retrieveRestaurant = createSelector(selectHomePage, (homePage) => homePage.restaurant);
export const retrievePopularProducts = createSelector(selectHomePage, (homePage) => homePage.popularProducts);
export const retrieveTopUsers = createSelector(selectHomePage, (homePage) => homePage.topUsers);
