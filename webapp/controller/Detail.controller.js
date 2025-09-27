sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
], function(Controller, UIComponent, JSONModel) {
    "use strict";

    return Controller.extend("order.controller.Detail", {
        onInit: function() {
            var oRouter = UIComponent.getRouterFor(this);
            oRouter.getRoute("RouteDetail").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function(oEvent) {
            var sProductId = oEvent.getParameter("arguments").productId;
            var oModel = this.getView().getModel("Products");
            var oData = oModel.getProperty("/Products");
            var oProduct = oData.find(p => p.ProductID === sProductId);

            // Bind the selected product to the view
            this.getView().setModel(new JSONModel(oProduct), "SelectedProduct");
        },

        onNavBack: function() {
            var oRouter = UIComponent.getRouterFor(this);
            oRouter.navTo("RouteView1");
        }
    });
});
