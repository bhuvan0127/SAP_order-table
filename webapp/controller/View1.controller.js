sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "order/controller/Add.controller",
    "order/controller/Edit.controller",
    "order/controller/Delete.controller"
], (Controller,JSONModel,Filter,FilterOperator,AddController,EditController,DeleteController) => {
    "use strict";

    return Controller.extend("order.controller.View1", {
        onInit() {
            
        },
        onSearch(oEvent){
                var sQuery=oEvent.getParameter("query");
                var oTable=this.byId("productsTable");
                var oBinding=oTable.getBinding("items");
            if(!sQuery){
                oBinding.filter([]);
                return;
            }
        var aFilters=[
            new Filter("ProductID",FilterOperator.Contains,sQuery),
            new Filter("ProductName",FilterOperator.Contains,sQuery),
            new Filter("Region",FilterOperator.Contains,sQuery),
            new Filter("BookedDate",FilterOperator.Contains,sQuery),
            new Filter("DeliveredDate",FilterOperator.Contains,sQuery),
            new Filter("Status",FilterOperator.Contains,sQuery),
            new Filter("Address",FilterOperator.Contains,sQuery)
        ];
        var oFilter=new Filter({
            filters: aFilters,
            and:false
        });
        oBinding.filter(oFilter);
        },
         onAdd() {
            var oModel = this.getView().getModel("Products");   
            var oTable = this.byId("ProductsTable");
            var oAdd = new AddController(oTable, oModel);
            oAdd.onAdd();
         },
          onEdit() {
            var oModel = this.getView().getModel("Products");
            var oTable = this.byId("productsTable");
            var oEdit = new EditController(oTable, oModel);
            oEdit.onEdit();
        },

        onDelete() {
            var oModel = this.getView().getModel("Products");
            var oTable = this.byId("productsTable");
            var oDelete = new DeleteController(oTable, oModel);
            oDelete.onDelete();
        },
        onViewDetails: function() {
    var oTable = this.byId("productsTable");
    var oSelectedItem = oTable.getSelectedItem();

    if (!oSelectedItem) {
        sap.m.MessageToast.show("Please select a product first");
        return;
    }

    var oCtx = oSelectedItem.getBindingContext("Products");
    var sProductId = oCtx.getProperty("ProductID");

    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
    oRouter.navTo("RouteDetail", { productId: sProductId });
}


    });
});