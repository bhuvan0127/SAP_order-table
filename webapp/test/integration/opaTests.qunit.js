/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["order/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
