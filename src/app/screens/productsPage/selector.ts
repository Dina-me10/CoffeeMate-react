import { createSelector } from "@reduxjs/toolkit";

const selectProductsPage = (state: any) => state.productsPage;

export const retrieveRestaurant = createSelector(selectProductsPage, (productsPage) => productsPage.restaurant);
export const retrieveProducts = createSelector(selectProductsPage, (productsPage) => productsPage.products);
export const retrieveChosenProduct = createSelector(selectProductsPage, (productsPage) => productsPage.chosenProduct);
