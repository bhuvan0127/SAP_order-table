sap.ui.define([
    "sap/m/Dialog",
    "sap/m/Input",
    "sap/m/Label",
    "sap/m/Button",
    "sap/m/MessageToast",
    "sap/ui/layout/VerticalLayout"
],(Dialog,Input,Label,Button,MessageToast,VerticalLayout)=>{
    "use strict"
    return function (oTable,oModel){
        return {
            onAdd(){
                var oDialog=new Dialog({
                    title:"Add New Product",
                    content: new VerticalLayout({
                        content:[
                            new Label({text:"ProductID"}),
                            new Input("addProductID"),
                            new Label({text:"ProductName"}),
                            new Input("addProductName"),
                            new Label({text:"Region"}),
                            new Input("addRegion"),
                            new Label({text:"BookedDate"}),
                            new Input("addBookedDate"),
                            new Label({text:"DeliveredDate"}),
                            new Input("addDeliveredDate"),
                            new Label({text:"Status"}),
                            new Input("addStatus"),
                            new Label({text:"Address"}),
                            new Input("addAddress"),
                        ]
                    }),
                    beginButton: new Button({
                        text:"Add",
                        press: function (){
                            var aData=oModel.getProperty("/Products");
                            aData.push({
                                ProductID: sap.ui.getCore().byId("addProductID").getValue(),
                                ProductName: sap.ui.getCore().byId("addProductName").getValue(),
                                Region: sap.ui.getCore().byId("addRegion").getValue(),
                                BookedDate: sap.ui.getCore().byId("addBookedDate").getValue(),
                                DeliveredDate: sap.ui.getCore().byId("addDeliveredDate").getValue(),
                                Status: sap.ui.getCore().byId("addStatus").getValue(),
                                Address: sap.ui.getCore().byId("addAddress").getValue()
                            });
                            oModel.setProperty("/Products", aData);
                            oDialog.close();
                            MessageToast.show("Product added!");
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
