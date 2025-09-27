sap.ui.define([
    "sap/m/Dialog",
    "sap/m/Input",
    "sap/m/Label",
    "sap/m/Button",
    "sap/m/MessageToast",
    "sap/ui/layout/VerticalLayout"
],(Dialog,Input,Label,Button,MessageToast,VerticalLayout)=>{
    "use strict";

    return function(oTable,oModel){
        return {
            onEdit(){
                var oSelectedItem=oTable.getSeledtedItem();
                if(!oSelectedItem){
                    MessageToast.show("please select another product");
                    return;
                }
                var oContext=oSelectedItem.getBindingContext("Products");
                var oData=oContext.getObject();
                var oDialog=new Dialog({
                    title:"Edit Product",
                    content: new VArticalLayout({
                        content:[
                            new Label({ text: "ProductID" }),
                            new Input("editProductID", { value: oData.ProductID }),
                            new Label({ text: "ProductName" }),
                            new Input("editProductName", { value: oData.ProductName }),
                            new Label({ text: "Region" }),
                            new Input("editRegion", { value: oData.Region }),
                            new Label({ text: "BookedDate" }),
                            new Input("editBookedDate", { value: oData.BookedDate }),
                            new Label({ text: "DeliveredDate" }),
                            new Input("editDeliveredDate", { value: oData.DeliveredDate }),
                            new Label({ text: "Status" }),
                            new Input("editStatus", { value: oData.Status }),
                            new Label({ text: "Address" }),
                            new Input("editAddress", { value: oData.Address })
                        ]
                    }),
                    beginButton: new Button({
                        text: "Save",
                        press: function () {
                            oContext.setProperty("ProductID", sap.ui.getCore().byId("editProductID").getValue());
                            oContext.setProperty("ProductName", sap.ui.getCore().byId("editProductName").getValue());
                            oContext.setProperty("Region", sap.ui.getCore().byId("editRegion").getValue());
                            oContext.setProperty("BookedDate", sap.ui.getCore().byId("editBookedDate").getValue());
                            oContext.setProperty("DeliveredDate", sap.ui.getCore().byId("editDeliveredDate").getValue());
                            oContext.setProperty("Status", sap.ui.getCore().byId("editStatus").getValue());
                            oContext.setProperty("Address", sap.ui.getCore().byId("editAddress").getValue());

                            oDialog.close();
                            MessageToast.show("Product updated!");
                        }
                    }),
                    endButton: new Button({
                        text: "Cancel",
                        press: function () {
                            oDialog.close();
                        }
                    })
                });
                oDialog.open();
            }
        };
    };
});