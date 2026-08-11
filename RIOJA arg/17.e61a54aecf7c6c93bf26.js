(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[17],{

/***/ "./src/app/loader/unlogged/unlogged-routing.module.ts":
/*!************************************************************!*\
  !*** ./src/app/loader/unlogged/unlogged-routing.module.ts ***!
  \************************************************************/
/*! exports provided: UnloggedRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UnloggedRoutingModule", function() { return UnloggedRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @link-ng/core-sdk */ "./node_modules/@link-ng/core-sdk/fesm5/link-ng-core-sdk.js");
/* harmony import */ var _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @link-ng/bootstrap-uix */ "./node_modules/@link-ng/bootstrap-uix/fesm5/link-ng-bootstrap-uix.js");





/**
 * Agregar las rutas de manera lazy por cada uno de los módulos para usuarios loggeados.
 *
 * Cada una de estas subrutas deben importar y configurar un módulo de rutas definido como *-routes
 * pasandole una configuracion en tiempo de construccion (distinta a la configuracion que cada modulo obtendra on-demand)
 */
var routes = [
    {
        path: '',
        children: [
            {
                path: 'login',
                component: _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_4__["LnkRootComponent"],
                data: {
                    cssBundle: '/auth-hb3-routes.css',
                    canDeactivateChild: [_link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkDeactivationGuardService"]]
                },
                loadChildren: function () { return __webpack_require__.e(/*! import() */ 2).then(__webpack_require__.bind(null, /*! ./routes/auth-lazy.module */ "./src/app/loader/unlogged/routes/auth-lazy.module.ts")).then(function (m) { return m.AuthLazyModule; }); }
            }
        ]
    },
];
/**
 * Agregar y configurar en este modulo todos los clientes que sean utilizados por las
 * rutas lazy incluidas arriba.
 */
var UnloggedRoutingModule = /** @class */ (function () {
    function UnloggedRoutingModule() {
    }
    UnloggedRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes), _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["CoreSdkModule"], _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_4__["BootstrapUixModule"]],
        })
    ], UnloggedRoutingModule);
    return UnloggedRoutingModule;
}());



/***/ })

}]);