sap.ui.define([
    "sap/m/MessageToast",
    "sap/m/MessageBox"
],(MessageToast,MessageBox)=>{
    "use strict";
     return function (oTable, oModel) {
        return {
            onDelete() {
                var oSelectedItem = oTable.getSelectedItem();
                if (!oSelectedItem) {
                    MessageToast.show("Please select a product to delete");
                    return;
                }

                var oContext = oSelectedItem.getBindingContext("Products");
                var sPath = oContext.getPath();

                MessageBox.confirm("Are you sure you want to delete this product?", {
                    actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                    onClose: function (sAction) {
                        if (sAction === MessageBox.Action.YES) {
                            var aData = oModel.getProperty("/Products");
                            var iIndex = parseInt(sPath.split("/").pop(), 10);
                            aData.splice(iIndex, 1);
                            oModel.setProperty("/Products", aData);

                            MessageToast.show("Product deleted!");
                        }
                    }
                });
            }
        };
    };
});