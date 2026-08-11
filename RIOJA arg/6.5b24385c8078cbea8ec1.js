(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[6],{

/***/ "./node_modules/@link/logged-user-hb3-bootstrap-routes/fesm5/link-logged-user-hb3-bootstrap-routes.js":
/*!************************************************************************************************************!*\
  !*** ./node_modules/@link/logged-user-hb3-bootstrap-routes/fesm5/link-logged-user-hb3-bootstrap-routes.js ***!
  \************************************************************************************************************/
/*! exports provided: AccountConfigResolverService, LoggedUserRoutesComponent, LoggedUserRoutesModule, NotificationToolResolverService, UserConfigResolverService, ɵa, ɵb, ɵc, ɵd, ɵe, ɵf */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AccountConfigResolverService", function() { return AccountConfigResolverService; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LoggedUserRoutesComponent", function() { return LoggedUserRoutesComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LoggedUserRoutesModule", function() { return LoggedUserRoutesModule; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "NotificationToolResolverService", function() { return NotificationToolResolverService; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UserConfigResolverService", function() { return UserConfigResolverService; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵa", function() { return ChangePasswordComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵb", function() { return ChangeUsernameComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵc", function() { return MoneyExchangeComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵd", function() { return UnlinkSoftTokenComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵe", function() { return ExternalUrlModalComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵf", function() { return OnBoardingComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @link-ng/core-sdk */ "./node_modules/@link-ng/core-sdk/fesm5/link-ng-core-sdk.js");
/* harmony import */ var _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @link-ng/bootstrap-uix */ "./node_modules/@link-ng/bootstrap-uix/fesm5/link-ng-bootstrap-uix.js");
/* harmony import */ var ngx_mask__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ngx-mask */ "./node_modules/ngx-mask/fesm5/ngx-mask.js");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var _link_sfa_hb3_client__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @link/sfa-hb3-client */ "./node_modules/@link/sfa-hb3-client/fesm5/link-sfa-hb3-client.js");
/* harmony import */ var _link_accounts_hb3_client__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @link/accounts-hb3-client */ "./node_modules/@link/accounts-hb3-client/fesm5/link-accounts-hb3-client.js");
/* harmony import */ var _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @link-ng/busyness-sdk */ "./node_modules/@link-ng/busyness-sdk/fesm5/link-ng-busyness-sdk.js");
/* harmony import */ var _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @link/users-hb3-client */ "./node_modules/@link/users-hb3-client/fesm5/link-users-hb3-client.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");
/* harmony import */ var _link_echeq_hb3_client__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @link/echeq-hb3-client */ "./node_modules/@link/echeq-hb3-client/fesm5/link-echeq-hb3-client.js");
/* harmony import */ var _link_money_exchange_hb3_client__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @link/money-exchange-hb3-client */ "./node_modules/@link/money-exchange-hb3-client/fesm5/link-money-exchange-hb3-client.js");
/* harmony import */ var _link_tickets_hb3_client__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @link/tickets-hb3-client */ "./node_modules/@link/tickets-hb3-client/fesm5/link-tickets-hb3-client.js");
/* harmony import */ var _link_config_hb3_client__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @link/config-hb3-client */ "./node_modules/@link/config-hb3-client/fesm5/link-config-hb3-client.js");
/* harmony import */ var _link_products_hb3_client__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @link/products-hb3-client */ "./node_modules/@link/products-hb3-client/fesm5/link-products-hb3-client.js");



















/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/logged-user-routes/logged-user-routes.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var LoggedUserRoutesComponent = /** @class */ (function () {
    function LoggedUserRoutesComponent(_modalService, _authService, _actionService, _refreshingSessionService, _notifications, _userConfiguration, _sfaConfiguration, userService, _configService, _logoutService) {
        var _this = this;
        this._modalService = _modalService;
        this._authService = _authService;
        this._actionService = _actionService;
        this._refreshingSessionService = _refreshingSessionService;
        this._notifications = _notifications;
        this._userConfiguration = _userConfiguration;
        this._sfaConfiguration = _sfaConfiguration;
        this.userService = userService;
        this._configService = _configService;
        this._logoutService = _logoutService;
        this.showModal = false;
        this.loaderSplash = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["Loader"]();
        this.externalUrlTransaction = '';
        this._subscription = new rxjs__WEBPACK_IMPORTED_MODULE_6__["Subscription"]();
        this.transactionValidationSfa = (/**
         * @param {?} transaction
         * @return {?}
         */
        function (transaction) {
            _this.loaderSplash.load(_this._sfaConfiguration.getEntityAndUerConfiguration(transaction.id)).subscribe((/**
             * @param {?} data
             * @return {?}
             */
            function (data) {
                _this.sfaConfig = data;
                if (data.sfa.sfaType === null
                    || data.sfa.sfaType === 'CB'
                    || (data.sfa.sfaType === 'ST' && data.userEnabled && !data.userLocked)) {
                    _this.doTransaction(transaction);
                }
                else {
                    _this.openModalSFAActivationRequest();
                }
            }), (/**
             * @param {?} _
             * @return {?}
             */
            function (_) {
                _this.splashRef.close();
            }));
        });
        this._actionService.menuEvents
            .subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            if (data) {
                _this.transactionRequest(data);
            }
        }));
        this.loaderSplash.asObservable()
            .subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            /** @type {?} */
            var subscription = new rxjs__WEBPACK_IMPORTED_MODULE_6__["Subscription"]();
            if (data.key === 'wait') {
                /** @type {?} */
                var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["ModalOptions"]();
                opts.showBackdrop = true;
                opts.size = 'large';
                opts.escapeDismiss = false;
                _this.splashRef = _this._modalService.open(_this.splash, null, opts);
                subscription = _this.splashRef.events
                    .subscribe((/**
                 * @param {?} response
                 * @return {?}
                 */
                function (response) {
                    if (response.type === 'close') {
                        subscription.unsubscribe();
                    }
                }));
            }
        }), (/**
         * @param {?} _
         * @return {?}
         */
        function (_) {
            _this.splashRef.close();
        }));
        this._userConfiguration.getConfigurations().subscribe({
            next: (/**
             * @param {?} conf
             * @return {?}
             */
            function (conf) {
                _this.configuration = conf;
                _this.userService.setDataSessionTime(parseInt(_this.configuration.tiempoInactividadSesion), _this.configuration.leyendaInactividadGenerales, _this.configuration.cerrarSesionInactividadGenerales, _this.configuration.continuarOpInactividadGenerales);
            }),
            error: (/**
             * @param {?} error
             * @return {?}
             */
            function (error) {
                error.preventErrorNotifications();
                _this.userService.setDataSessionTime(parseInt(_this.configuration.tiempoInactividadSesion), _this.configuration.leyendaInactividadGenerales, _this.configuration.cerrarSesionInactividadGenerales, _this.configuration.continuarOpInactividadGenerales);
            })
        });
        this._configService.getConfig().subscribe((/**
         * @param {?} config
         * @return {?}
         */
        function (config) {
            _this.generalConfig = config;
            if (_this.generalConfig.poseeOnboarding === 'true' && !_this.userService.user.lastConnection) {
                _this.openModalOnBoarding();
            }
        }));
        this._refreshingSessionService.onRefreshing.subscribe((/**
         * @return {?}
         */
        function () {
            // En caso q falle el Service, catcheo el error y disparo el expiring
            // this._notifications.expiring();
            // this._accountService.clearCache();
            // this._accountService.getAllAccounts().subscribe();
            _this.loaderSplash.load(_this._authService.refresh()).subscribe({
                next: (/**
                 * @return {?}
                 */
                function () {
                    _this.splashRef.close();
                }),
                error: (/**
                 * @param {?} err
                 * @return {?}
                 */
                function (err) {
                    _this._authService.logout().subscribe({
                        error: (/**
                         * @param {?} e
                         * @return {?}
                         */
                        function (e) {
                            e.preventErrorNotifications();
                        })
                    });
                    _this._notifications.unauthorized();
                })
            });
        }));
        this._subscription = this._logoutService.onLoggingOut.subscribe((/**
         * @return {?}
         */
        function () {
            _this._authService.logout().subscribe({
                next: (/**
                 * @return {?}
                 */
                function () {
                    _this._subscription.unsubscribe();
                }),
                error: (/**
                 * @param {?} e
                 * @return {?}
                 */
                function (e) {
                    e.preventErrorNotifications();
                    _this._subscription.unsubscribe();
                })
            });
        }));
    }
    /**
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.ngOnDestroy = /**
     * @return {?}
     */
    function () {
        this._subscription.unsubscribe();
    };
    /**
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.ngAfterViewInit = /**
     * @return {?}
     */
    function () {
        // if (this.configuration.poseeOnboarding && !this.userService.user.lastConnection) {
        //   this.openModalOnBoarding();
        // }
    };
    /**
     *
     * @param action action recibida del menú principal, puede tener seguridad sfa o no.
     * si la tansacción requiere sfa , el id recibido tiene que ser el id definido en sfa
     */
    /**
     *
     * @param {?} action action recibida del menú principal, puede tener seguridad sfa o no.
     * si la tansacción requiere sfa , el id recibido tiene que ser el id definido en sfa
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.transactionRequest = /**
     *
     * @param {?} action action recibida del menú principal, puede tener seguridad sfa o no.
     * si la tansacción requiere sfa , el id recibido tiene que ser el id definido en sfa
     * @return {?}
     */
    function (action) {
        if (action.hasSfa) {
            this.transactionValidationSfa(action);
        }
        else {
            this.doTransaction(action);
        }
    };
    /**
     * @param {?} transaction
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.doTransaction = /**
     * @param {?} transaction
     * @return {?}
     */
    function (transaction) {
        switch (transaction.id) {
            case _link_sfa_hb3_client__WEBPACK_IMPORTED_MODULE_7__["TRANSACTION_TYPES"].CHANGE_PASSWORD_USER:
                this.openModalChangePassword();
                break;
            case _link_sfa_hb3_client__WEBPACK_IMPORTED_MODULE_7__["TRANSACTION_TYPES"].USR_MODIF_NOMBRE_USUARIO:
                this.openModalChangeUsername();
                break;
            case _link_sfa_hb3_client__WEBPACK_IMPORTED_MODULE_7__["TRANSACTION_TYPES"].MODAL_MONEY_EXCHANGE:
                this.openModalMoneyExchange(transaction);
                break;
            case 'MODAL_UNLINK_SOFT_TOKEN':
                this.openModalUnlinkSoftToken();
                break;
            case 'PAMPA_CLUB':
                this.openModalExternalUrl('BENEFICIOS');
                break;
            case 'RESUMENES':
                this.openModalExternalUrl('DOCUMENTOS');
                break;
            case 'ON_BOARDING':
                this.openModalOnBoarding();
                break;
            case 'COMISSION_COMPARATOR':
                this.openCommissionAlert();
                break;
            default:
                this.splashRef.close();
                break;
        }
    };
    /**
     * @param {?} transaction
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.openModalMoneyExchange = /**
     * @param {?} transaction
     * @return {?}
     */
    function (transaction) {
        var _this = this;
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'large';
        this.showModal = true;
        /** @type {?} */
        var modalRef = this._modalService.open(this.modalMoneyExchange, null, opts);
        /** @type {?} */
        var subscription = modalRef.events.subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            if (data.type === 'close') {
                _this.showModal = false;
                if (data.args[0].refresh) {
                    transaction.options.onClose();
                }
                subscription.unsubscribe();
            }
        }));
    };
    /**
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.openModalChangeUsername = /**
     * @return {?}
     */
    function () {
        var _this = this;
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'x-large';
        this.showModal = true;
        /** @type {?} */
        var modalRef = this._modalService.open(this.modalChangeUsername, null, opts);
        /** @type {?} */
        var subscription = modalRef.events.subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            if (data.type === 'close') {
                _this.showModal = false;
                subscription.unsubscribe();
            }
        }));
    };
    /**
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.openModalUnlinkSoftToken = /**
     * @return {?}
     */
    function () {
        var _this = this;
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'x-large';
        this.showModal = true;
        /** @type {?} */
        var modalRef = this._modalService.open(this.modalUnlinkSoftToken, null, opts);
        /** @type {?} */
        var subscription = modalRef.events.subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            if (data.type === 'close') {
                _this.showModal = false;
                subscription.unsubscribe();
            }
        }));
    };
    /**
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.openModalChangePassword = /**
     * @return {?}
     */
    function () {
        var _this = this;
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'x-large';
        this.showModal = true;
        /** @type {?} */
        var modalRef = this._modalService.open(this.modalChangePass, null, opts);
        /** @type {?} */
        var subscription = modalRef.events.subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            if (data.type === 'close') {
                _this.showModal = false;
                subscription.unsubscribe();
            }
        }));
    };
    /**
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.openModalSFAActivationRequest = /**
     * @return {?}
     */
    function () {
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'large';
        opts.escapeDismiss = true;
        /** @type {?} */
        var modalRef = this._modalService.open(this.sfaActivationModal, null, opts);
        /** @type {?} */
        var subscription = modalRef.events.subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            if (data.type === 'close') {
                subscription.unsubscribe();
            }
        }));
    };
    /**
     * @param {?} transaction
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.openModalExternalUrl = /**
     * @param {?} transaction
     * @return {?}
     */
    function (transaction) {
        var _this = this;
        this.externalUrlTransaction = transaction;
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'large';
        this.showModal = true;
        /** @type {?} */
        var modalRef = this._modalService.open(this.modalPampaClub, null, opts);
        /** @type {?} */
        var subscription = modalRef.events.subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            if (data.type === 'close') {
                _this.showModal = false;
                subscription.unsubscribe();
            }
        }));
    };
    /**
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.openModalOnBoarding = /**
     * @return {?}
     */
    function () {
        var _this = this;
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'large';
        this.showModal = true;
        /** @type {?} */
        var modalRef = this._modalService.open(this.modalOnBoarding, null, opts);
        /** @type {?} */
        var subscription = modalRef.events
            .subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            if (data.type === 'close') {
                subscription.unsubscribe();
                _this.showModal = false;
            }
        }));
    };
    /**
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.openCommissionAlert = /**
     * @return {?}
     */
    function () {
        var _this = this;
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'large';
        this.showModal = true;
        /** @type {?} */
        var modalRef = this._modalService.open(this.commissionComparator, null, opts);
        /** @type {?} */
        var subscription = modalRef.events
            .subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            if (data.type === 'close') {
                subscription.unsubscribe();
                _this.showModal = false;
            }
        }));
    };
    /**
     * @param {?} navigate
     * @return {?}
     */
    LoggedUserRoutesComponent.prototype.closeCommission = /**
     * @param {?} navigate
     * @return {?}
     */
    function (navigate) {
        this._modalService.close();
        if (navigate) {
            window.open(this.configuration.URLComparacionComiciones);
        }
    };
    LoggedUserRoutesComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-logged-user-route',
                    template: "<router-outlet></router-outlet>\r\n<ng-template #modalChangePass>\r\n  <lnk-change-password *ngIf=\"showModal\"></lnk-change-password>\r\n</ng-template>\r\n\r\n<ng-template #modalChangeUsername>\r\n  <lnk-change-username *ngIf=\"showModal\" [sfaConfig]=\"sfaConfig.sfa\"></lnk-change-username>\r\n</ng-template>\r\n\r\n<ng-template #modalUnlinkSoftToken>\r\n  <lnk-unlink-soft-token *ngIf=\"showModal\"></lnk-unlink-soft-token>\r\n</ng-template>\r\n\r\n<ng-template #modalMoneyExchange>\r\n  <lnk-money-exchange *ngIf=\"showModal\"></lnk-money-exchange>\r\n</ng-template>\r\n\r\n<ng-template #modalPampaClub>\r\n  <lnk-external-url [transaction]=\"externalUrlTransaction\" *ngIf=\"showModal\"></lnk-external-url>\r\n</ng-template>\r\n\r\n<ng-template #sfaActivationRef>\r\n  <sfa-activation-request [sfaConfig]=\"sfaConfig\"></sfa-activation-request>\r\n</ng-template>\r\n\r\n<ng-template #splash>\r\n  <lnk-splash lnkGhost lnkGhostAppearance class=\"lnk-layer d-block fh-100\"></lnk-splash>\r\n</ng-template>\r\n\r\n<!-- Modal solicitar prestamo preaprobado-->\r\n<ng-template #modalOnBoarding>\r\n  <lnk-on-boarding *ngIf=\"showModal\" [configuration]=\"configuration\" [generalConfig]=\"generalConfig\"></lnk-on-boarding>\r\n</ng-template>\r\n\r\n<ng-template #commissionComparator>\r\n  <lnk-stepper #stepper (cancel)=\"closeCommission(false)\">\r\n    <lnk-step title=\"Comparaci\u00F3n de comisiones\" [showIndex]=\"false\" [showStatus]=\"false\">\r\n      <lnk-form>\r\n        <lnk-form-field lnkTemplateField>\r\n          <div class=\"d-flex flex-column loan-type-container text-center my-2 w-100\">\r\n            <span [innerHtml]=\"configuration.leyendaInformativaComparacionComiciones | safe: 'html'\"\r\n              class=\"text-size-2\"> </span>\r\n          </div>\r\n          <div class=\"d-flex flex-column loan-type-container text-center my-2 w-100  mt-4\">\r\n            <span [innerHtml]=\"configuration.subLeyendaInformativaComparacionComiciones | safe: 'html'\"\r\n              class=\"text-size-2 text-primary\"> </span>\r\n          </div>\r\n          <div class=\"w-100 d-flex flex-row justify-content-center mt-5\">\r\n\r\n            <button (click)=\"closeCommission(false)\"\r\n              class=\"btn btn-link text-size-1 px-3 py-2 mx-2 text-uppercase text-gray-800\">\r\n              {{configuration.botonCancelarGnerales}}\r\n            </button>\r\n\r\n\r\n            <button (click)=\"closeCommission(true)\"\r\n              class=\"btn text-size-1 px-3 py-2 text-uppercase transitive-all border-0 mx-2 btn-primary gradient-90\">\r\n              {{ configuration.nombreOpcionesComparacionComiciones}}\r\n            </button>\r\n          </div>\r\n        </lnk-form-field>\r\n      </lnk-form>\r\n    </lnk-step>\r\n  </lnk-stepper>\r\n</ng-template>"
                }] }
    ];
    /** @nocollapse */
    LoggedUserRoutesComponent.ctorParameters = function () { return [
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkBaseModalService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__["AuthService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkActionService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkLayoutExpiringSessionListenerService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkNotificationService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__["UserConfigurationsService"] },
        { type: _link_sfa_hb3_client__WEBPACK_IMPORTED_MODULE_7__["SfaConfigurationsService"] },
        { type: _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_9__["LnkUserService"] },
        { type: _link_accounts_hb3_client__WEBPACK_IMPORTED_MODULE_8__["GeneralConfigService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkLogOutService"] }
    ]; };
    LoggedUserRoutesComponent.propDecorators = {
        modalChangePass: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['modalChangePass', { static: true },] }],
        modalMoneyExchange: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['modalMoneyExchange', { static: true },] }],
        modalChangeUsername: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['modalChangeUsername', { static: true },] }],
        modalUnlinkSoftToken: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['modalUnlinkSoftToken', { static: true },] }],
        modalOnBoarding: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['modalOnBoarding', { static: true },] }],
        modalPampaClub: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['modalPampaClub', { static: true },] }],
        sfaActivationModal: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['sfaActivationRef', { static: true },] }],
        splash: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['splash', { static: true },] }],
        commissionComparator: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['commissionComparator', { static: true },] }]
    };
    return LoggedUserRoutesComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/change-password/change-password.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var ChangePasswordComponent = /** @class */ (function () {
    function ChangePasswordComponent(formBuilder, validators, _modalService, _notifications, _configUser, _userUpdate) {
        var _this = this;
        this.formBuilder = formBuilder;
        this.validators = validators;
        this._modalService = _modalService;
        this._notifications = _notifications;
        this._configUser = _configUser;
        this._userUpdate = _userUpdate;
        this.stepperLoader = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["Loader"]();
        this.showRecomendations = false;
        this.changePassword = (/**
         * @return {?}
         */
        function () {
            return _this._userUpdate.updatePassword(_this.oldPassword, _this.password).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["catchError"])((/**
             * @param {?} error
             * @return {?}
             */
            function (error) {
                if (error && error.error && error.error.code === 'USR_CHP000_BAD_PASSWORD_BLOCK') {
                    _this._notifications.unauthorized();
                    setTimeout((/**
                     * @return {?}
                     */
                    function () {
                        _this._notifications.error({ message: error.error.message });
                    }), 500);
                }
                return Object(rxjs__WEBPACK_IMPORTED_MODULE_6__["throwError"])(error);
            })));
            ;
        });
        this.oldPasswordControl = this.formBuilder.control('', [this.validators.required()]);
        this.passwordControl = this.formBuilder.control('', [this.validators.required()]);
        this.confirmPasswordControl = this.formBuilder.control('', [this.validators.required()]);
        this.changePasswordForm = this.formBuilder.group({
            oldPassword: this.oldPasswordControl,
            password: this.passwordControl,
            confirmpassword: this.confirmPasswordControl
        }, {
            validators: [this.validators.samePassword('Las contraseñas deben ser iguales')]
        });
    }
    Object.defineProperty(ChangePasswordComponent.prototype, "oldPassword", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.oldPasswordControl) {
                return null;
            }
            return this.oldPasswordControl.value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(ChangePasswordComponent.prototype, "password", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.passwordControl) {
                return null;
            }
            return this.passwordControl.value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(ChangePasswordComponent.prototype, "passwordConfirm", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.confirmPasswordControl) {
                return null;
            }
            return this.confirmPasswordControl.value;
        },
        enumerable: true,
        configurable: true
    });
    /**
     * @return {?}
     */
    ChangePasswordComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
        var _this = this;
        this.stepperLoader.load(this._configUser.getConfigurations()).subscribe({
            next: (/**
             * @param {?} config
             * @return {?}
             */
            function (config) {
                _this.configuration = config;
                /** @type {?} */
                var passwordValidations = [];
                passwordValidations.push(_this.validators.required());
                passwordValidations.push(_this.validators.repeated(_this.configuration.passwordSize.repeated));
                passwordValidations.push(_this.validators.minLength(_this.configuration.passwordSize.min));
                passwordValidations.push(_this.validators.maxLength(_this.configuration.passwordSize.max, _this.configuration.passwordSize.maxDescription));
                _this.configuration.passwordValidations.forEach((/**
                 * @param {?} validation
                 * @return {?}
                 */
                function (validation) {
                    passwordValidations.push(_this.validators.pattern((/** @type {?} */ (validation.regexp))));
                }));
                _this.passwordControl.setValidators(passwordValidations);
                _this.passwordControl.updateValueAndValidity();
                _this.changePasswordForm.updateValueAndValidity();
            })
        });
    };
    /**
     * @param {?} refresh
     * @return {?}
     */
    ChangePasswordComponent.prototype.close = /**
     * @param {?} refresh
     * @return {?}
     */
    function (refresh) {
        this._modalService.close([refresh]);
    };
    /**
     * @param {?} event
     * @return {?}
     */
    ChangePasswordComponent.prototype.onKeydown = /**
     * @param {?} event
     * @return {?}
     */
    function (event) {
        if (event.key === " ") {
            event.preventDefault();
        }
    };
    /**
     * @return {?}
     */
    ChangePasswordComponent.prototype.toShowRecomendations = /**
     * @return {?}
     */
    function () {
        this.showRecomendations = !this.showRecomendations;
    };
    ChangePasswordComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-change-password',
                    template: "<lnk-stepper [showStatus]=\"false\" (cancel)=\"close(false)\" [loader]=\"stepperLoader\">\r\n  <lnk-step title=\"Defin\u00ED tu nueva contrase\u00F1a\">\r\n    <lnk-form>\r\n\r\n      <lnk-form-field lnkPasswordField label=\"Contrase\u00F1a actual\">\r\n        <input #input [maxlength]=\"configuration?.passwordSize.max\" [formControl]=\"oldPasswordControl\" type=\"password\"\r\n          (keydown)=\"onKeydown($event)\">\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkPasswordField label=\"Nueva contrase\u00F1a\">\r\n        <input #input [maxlength]=\"configuration?.passwordSize?.max\" [formControl]=\" passwordControl\" type=\"password\"\r\n          (keydown)=\"onKeydown($event)\">\r\n        <lnk-field-tips>\r\n          <span class=\"text-gray-800 font-weight-bolder text-size-1\">Tu contrase\u00F1a\r\n            debe contener\r\n          </span>\r\n          <span class=\"d-flex flex-row justify-content-start align-items-start regex-leyend\"\r\n            *ngFor=\"let validation of configuration?.passwordValidations \"\r\n            [class.text-regex]=\"validation?.regexp.test(password)\">\r\n            <svg-icon class=\"text-regex\" [hidden]='!validation?.regexp.test(password)' src=\"assets/icons/check-xs.svg\"\r\n              [svgStyle]=\"{ 'width.px':14, 'height.px':14}\" alt=\"\">\r\n            </svg-icon>\r\n            <svg-icon class=\"text-muted\" [hidden]='validation?.regexp.test(password)' src=\"assets/icons/cross-alt.svg\"\r\n              [svgStyle]=\"{ 'width.px':14, 'height.px':14}\" alt=\"\">\r\n            </svg-icon>\r\n            <span class=\"ml-1 text-size-2\">{{validation.description}} </span>\r\n          </span>\r\n          <div class=\"mt-3\" lnkHollow>\r\n            <div lnkGhost lnkGhostAppearance *ngIf=\"!showRecomendations\" flexible=\"height\">\r\n              <a href=\"javascript:;\" class=\"text-size-2 mb-3\" (click)=\"toShowRecomendations()\">\r\n                <span [innerHtml]=\"configuration?.verSugerenciasSeguridad | safe: 'html'\"></span>\r\n              </a>\r\n            </div>\r\n            <div lnkGhost lnkGhostAppearance class=\"d-flex flex-column\" flexible=\"height\" *ngIf=\"showRecomendations\">\r\n              <span [innerHtml]=\"configuration?.informativaSugerenciasSeguridad | safe: 'html'\"></span>\r\n              <a href=\"javascript:;\" class=\"text-size-2 my-3\" (click)=\"toShowRecomendations()\">\r\n                <span [innerHtml]=\"configuration?.ocultarSugerenciasSeguridad | safe: 'html'\"></span>\r\n              </a>\r\n            </div>\r\n          </div>\r\n        </lnk-field-tips>\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkPasswordField label=\"Repetir contrase\u00F1a\">\r\n        <input #input [formControl]=\"confirmPasswordControl\" type=\"password\" (keydown)=\"onKeydown($event)\">\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkButtonsField nextLabel=\"Confirmar\" pravLabel=\"Volver\" [nextHandler]=\"changePassword\"\r\n        [disableNext]=\"changePasswordForm.invalid || passwordControl.value !== confirmPasswordControl.value\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step [showBackground]=\" true\" [showCancel]=\"false\" [showStatus]=\"false\" [showIndex]=\"false\">\r\n    <lnk-form class=\"lnk-confirm-form\">\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column align-items-center justify-content-center text-white mb-5\">\r\n          <svg-icon src=\"assets/icons/check.svg\"></svg-icon>\r\n          <span class=\"text-size-5 font-weight-bold mt-4\">\u00A1Listo!</span>\r\n          <span class=\"text-size-5 font-weight-bold\">Tu contrase\u00F1a se cambi\u00F3 con \u00E9xito</span>\r\n        </div>\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex justify-content-center text-white mt-5 mb-4\">\r\n          <button class=\"btn btn-outline-white hover-text-white text-size-1 py-2 px-3 text-uppercase\"\r\n            (click)=\"close(false)\">Finalizar</button>\r\n        </div>\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n</lnk-stepper>\r\n"
                }] }
    ];
    /** @nocollapse */
    ChangePasswordComponent.ctorParameters = function () { return [
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkValidatorsService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkBaseModalService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkNotificationService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__["UserConfigurationsService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__["UserUpdateService"] }
    ]; };
    return ChangePasswordComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/change-username/change-username.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var ChangeUsernameComponent = /** @class */ (function () {
    function ChangeUsernameComponent(_formBuilder, _validators, _modalService, _configUser, _userUpdate) {
        var _this = this;
        this._formBuilder = _formBuilder;
        this._validators = _validators;
        this._modalService = _modalService;
        this._configUser = _configUser;
        this._userUpdate = _userUpdate;
        this.stepperLoader = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["Loader"]();
        this.configuration = new _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__["UserConfiguration"]();
        this.changeUSername = (/**
         * @return {?}
         */
        function () {
            return _this._userUpdate.updateUSerAlias(_this.username, _this.otp);
        });
        this.requireSfa = (/**
         * @return {?}
         */
        function () {
            if (_this.sfaConfig.sfaType === 'ST' || _this.sfaConfig.sfaType === 'CB') {
                /** @type {?} */
                var obs = Object(rxjs__WEBPACK_IMPORTED_MODULE_6__["timer"])(300);
                obs.subscribe();
                return obs;
            }
            else {
                return _this.changeUSername();
            }
        });
        this.usernameControl = this._formBuilder.control('', [this._validators.required()]);
        this.usernameForm = this._formBuilder.group({
            userName: this.usernameControl,
        });
        this.otpControl = this._formBuilder.control('');
        this.otpForm = this._formBuilder.group({
            otp: this.otpControl
        });
    }
    Object.defineProperty(ChangeUsernameComponent.prototype, "username", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.usernameControl) {
                return null;
            }
            return this.usernameControl.value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(ChangeUsernameComponent.prototype, "otp", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.otpControl) {
                return null;
            }
            return this.otpControl.value;
        },
        enumerable: true,
        configurable: true
    });
    /**
     * @return {?}
     */
    ChangeUsernameComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
        var _this = this;
        if (this.sfaConfig.sfaType) {
            /** @type {?} */
            var otpValidators = [this._validators.required()];
            if (this.sfaConfig.sfaType === 'ST') {
                otpValidators.push(this._validators.numeric(), this._validators.minLength(6), this._validators.maxLength(6));
            }
            this.otpControl.setValidators(otpValidators);
        }
        this.stepperLoader.load(this._configUser.getConfigurations()).subscribe({
            next: (/**
             * @param {?} config
             * @return {?}
             */
            function (config) {
                _this.configuration = config;
                /** @type {?} */
                var aliasvalidations = [];
                aliasvalidations.push(_this._validators.required());
                aliasvalidations.push(_this._validators.minLength(_this.configuration.userSize.min, _this.configuration.userSize.minDescription));
                aliasvalidations.push(_this._validators.maxLength(_this.configuration.userSize.max, _this.configuration.userSize.maxDescription));
                _this.configuration.userValidations.forEach((/**
                 * @param {?} validation
                 * @return {?}
                 */
                function (validation) {
                    aliasvalidations.push(_this._validators.pattern((/** @type {?} */ (validation.regexp)), validation.description));
                }));
                _this.configuration.tituloTransaccionCambiarNombreUsuario;
                _this.usernameControl.setValidators(aliasvalidations);
                _this.usernameControl.updateValueAndValidity();
                _this.usernameForm.updateValueAndValidity();
                _this.refreshInput();
            })
        });
    };
    /**
     * @return {?}
     */
    ChangeUsernameComponent.prototype.refreshInput = /**
     * @return {?}
     */
    function () {
        var _this = this;
        this.input.nativeElement.focus();
        Object(rxjs__WEBPACK_IMPORTED_MODULE_6__["timer"])(500).subscribe((/**
         * @return {?}
         */
        function () {
            _this.input.nativeElement.blur();
        }));
    };
    /**
     * @param {?} refresh
     * @return {?}
     */
    ChangeUsernameComponent.prototype.close = /**
     * @param {?} refresh
     * @return {?}
     */
    function (refresh) {
        this._modalService.close([refresh]);
    };
    /**
     * @param {?} event
     * @return {?}
     */
    ChangeUsernameComponent.prototype.onKeydown = /**
     * @param {?} event
     * @return {?}
     */
    function (event) {
        if (event.key === " ") {
            event.preventDefault();
        }
    };
    ChangeUsernameComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-change-username',
                    template: "<lnk-stepper [showStatus]=\"false\" (cancel)=\"close(false)\" [loader]=\"stepperLoader\">\r\n  <lnk-step [title]=\"configuration?.tituloTransaccionCambiarNombreUsuario\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkInputField label=\"Usuario\" [optional]=\"true\">\r\n        <input #input [formControl]=\"usernameControl\" (keydown)=\"onKeydown($event)\"\r\n          [maxLength]=\"configuration?.userSize?.max\">\r\n        <lnk-field-tips>\r\n          <span class=\"text-gray-800 font-weight-bolder text-size-1\">Tu nombre de usuario podr\u00EDa\r\n            contener:</span>\r\n          <span [innerHtml]=\"configuration?.userSize?.tips | safe: 'html'\" *ngIf=\"configuration?.userSize?.tips\"></span>\r\n        </lnk-field-tips>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField nextLabel=\"Confirmar\" [nextHandler]=\"requireSfa\"\r\n        [disableNext]=\"usernameForm.invalid\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n  <!-- Paso 4 C\u00F3digo SFA trf -->\r\n  <lnk-step [title]=\"configuration?.leyendaCodigoValidacion\" *ngIf=\"sfaConfig.sfaType === 'ST' \">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"mb-3 mt-2 text-center\">\r\n          <span class=\" text-size-3\" [innerHTML]=\"configuration?.subleyendaCodValGenerales | safe: 'html'\"></span>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkPinCodeField label=\"C\u00F3digo\" [formControl]=\"otpControl\" [totalInputs]='6'>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"changeUSername\" nextLabel=\"Confirmar\" prevLabel=\"Volver\"\r\n        [disableNext]=\"otpForm.invalid\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step [title]=\"configuration?.leyendaClaveBasicaGenerales\" *ngIf=\"sfaConfig.sfaType === 'CB' \">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <label class=\" text-size-2 font-weight-bold ml-3\">Contrase\u00F1a</label>\r\n        <lnk-password-field #passField [formControl]=\"otpControl\" [placeHolder]=\"'Ingresa tu contrase\u00F1a'\"\r\n          [showStrongCheck]=\"false\">\r\n        </lnk-password-field>\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"changeUSername\" nextLabel=\"Confirmar\" prevLabel=\"Volver\"\r\n        [disableNext]=\"otpForm.invalid\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step [showBackground]=\"true\" [showCancel]=\"false\" [showStatus]=\"false\" [showIndex]=\"false\">\r\n    <lnk-form class=\"lnk-confirm-form\">\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column align-items-center justify-content-center text-white mb-5\">\r\n          <svg-icon src=\"assets/icons/check.svg\"></svg-icon>\r\n          <span class=\"text-size-5 font-weight-bold mt-4\">\u00A1Listo!</span>\r\n          <span class=\"text-size-5 font-weight-bold\">Tu usuario se cambi\u00F3 con \u00E9xito</span>\r\n        </div>\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex justify-content-center text-white mt-5 mb-4\">\r\n          <button class=\"btn btn-outline-white hover-text-white text-size-1 py-2 px-3 text-uppercase\"\r\n            (click)=\"close(false)\">Finalizar</button>\r\n        </div>\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n</lnk-stepper>\r\n"
                }] }
    ];
    /** @nocollapse */
    ChangeUsernameComponent.ctorParameters = function () { return [
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkValidatorsService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkBaseModalService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__["UserConfigurationsService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__["UserResetPasswordService"] }
    ]; };
    ChangeUsernameComponent.propDecorators = {
        input: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['input', { static: true, read: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ElementRef"] },] }],
        sfaConfig: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }]
    };
    return ChangeUsernameComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/services/user-config-resolver.service.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var UserConfigResolverService = /** @class */ (function () {
    function UserConfigResolverService(_generalConfig, _usersConfig, _sfaConfig) {
        this._generalConfig = _generalConfig;
        this._usersConfig = _usersConfig;
        this._sfaConfig = _sfaConfig;
    }
    /**
     * @return {?}
     */
    UserConfigResolverService.prototype.resolve = /**
     * @return {?}
     */
    function () {
        var _this = this;
        return this._usersConfig.getConfigurations().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["map"])((/**
         * @param {?} res
         * @return {?}
         */
        function (res) {
            _this._generalConfig.menuOptions = res.mainMenuOptions;
            _this._generalConfig.profileOptions = res.profileMenuOptions;
            _this._generalConfig.defaultErrorMsg = res.mensajeErrorDefault;
            _this._generalConfig.onBoarding = res.poseeOnboarding === 'true' ? true : false;
            _this._sfaConfig.setMessagges(res);
        })), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["catchError"])((/**
         * @param {?} err
         * @return {?}
         */
        function (err) {
            throw err;
        })));
    };
    UserConfigResolverService.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Injectable"] }
    ];
    /** @nocollapse */
    UserConfigResolverService.ctorParameters = function () { return [
        { type: _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_9__["GeneralUserConfigService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__["UserConfigurationsService"] },
        { type: _link_sfa_hb3_client__WEBPACK_IMPORTED_MODULE_7__["SfaConfigurationsService"] }
    ]; };
    return UserConfigResolverService;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/services/account-config-resolver.service.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var AccountConfigResolverService = /** @class */ (function () {
    function AccountConfigResolverService(_accountConfigService, _generalConfig, _configService) {
        this._accountConfigService = _accountConfigService;
        this._generalConfig = _generalConfig;
        this._configService = _configService;
    }
    /**
     * @return {?}
     */
    AccountConfigResolverService.prototype.resolve = /**
     * @return {?}
     */
    function () {
        var _this = this;
        return this._configService.getConfig().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["map"])((/**
         * @param {?} res
         * @return {?}
         */
        function (res) {
            /** @type {?} */
            var accountsTYpes = [];
            /** @type {?} */
            var currencys = res.currencyType;
            /** @type {?} */
            var keyTributes = res.claveTributaria.map((/**
             * @param {?} d
             * @return {?}
             */
            function (d) { return d.Clave; }));
            /** @type {?} */
            var lnkCurrencys = res.currencyType.map((/**
             * @param {?} c
             * @return {?}
             */
            function (c) {
                return (/** @type {?} */ ({ id: c.code, symbol: c.symbol }));
            }));
            /** @type {?} */
            var accounts = res.accountType;
            accountsTYpes = accounts.map((/**
             * @param {?} d
             * @return {?}
             */
            function (d) {
                /** @type {?} */
                var currency = currencys.find((/**
                 * @param {?} c
                 * @return {?}
                 */
                function (c) { return c.code === d.currency; }));
                /** @type {?} */
                var accounType = {
                    id: d.code,
                    currencyCode: currency.code,
                    long: d.long + " en " + currency.label,
                    name: d.long,
                    short: d.short + " " + currency.symbol + " ",
                    currency: currency.symbol,
                    currencyLabel: currency.label
                };
                return accounType;
            }));
            _this._accountConfigService.accountTypes = accountsTYpes;
            _this._accountConfigService.keyTributes = keyTributes;
            _this._accountConfigService.currencys = lnkCurrencys;
            _this._generalConfig.onBoarding = res.poseeOnboarding === 'true' ? true : false;
            return res;
        })));
    };
    AccountConfigResolverService.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Injectable"] }
    ];
    /** @nocollapse */
    AccountConfigResolverService.ctorParameters = function () { return [
        { type: _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_9__["AccountConfigService"] },
        { type: _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_9__["GeneralUserConfigService"] },
        { type: _link_accounts_hb3_client__WEBPACK_IMPORTED_MODULE_8__["GeneralConfigService"] }
    ]; };
    return AccountConfigResolverService;
}());
if (false) {}
/**
 * @record
 */
function CurrencyType() { }
if (false) {}
/**
 * @record
 */
function Accounts() { }
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/services/notification-tool-resolver.service.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var NotificationToolResolverService = /** @class */ (function () {
    function NotificationToolResolverService(_echeqService, _notificationToolService) {
        this._echeqService = _echeqService;
        this._notificationToolService = _notificationToolService;
    }
    // ESTA CLASE NO SE ESTARIA USANDO, PERO SE DEJA PORQUE EN UN FUTURO SEGURO HAYA Q USARLA
    // ESTA CLASE NO SE ESTARIA USANDO, PERO SE DEJA PORQUE EN UN FUTURO SEGURO HAYA Q USARLA
    /**
     * @return {?}
     */
    NotificationToolResolverService.prototype.resolve = 
    // ESTA CLASE NO SE ESTARIA USANDO, PERO SE DEJA PORQUE EN UN FUTURO SEGURO HAYA Q USARLA
    /**
     * @return {?}
     */
    function () {
        var _this = this;
        return this._echeqService.getNotifications().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["map"])((/**
         * @param {?} res
         * @return {?}
         */
        function (res) {
            /** @type {?} */
            var admitir = {};
            /** @type {?} */
            var repudiados = {};
            /** @type {?} */
            var rechazados = {};
            /** @type {?} */
            var pedidoDevolucion = {};
            /** @type {?} */
            var onp = {};
            /** @type {?} */
            var pagados = {};
            /** @type {?} */
            var cobrados = {};
            /** @type {?} */
            var cesionPorAdmitir = {};
            /** @type {?} */
            var notifications;
            /** @type {?} */
            var counter = res.contador;
            _this._notificationToolService.addNotifications({ counter: counter, notifications: notifications });
            return res;
        })));
    };
    NotificationToolResolverService.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Injectable"] }
    ];
    /** @nocollapse */
    NotificationToolResolverService.ctorParameters = function () { return [
        { type: _link_echeq_hb3_client__WEBPACK_IMPORTED_MODULE_13__["EcheqServices"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkNotificationToolService"] }
    ]; };
    return NotificationToolResolverService;
}());
if (false) {}
/**
 * @record
 */
function Notif() { }
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/money-exchange/money-exchange.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
/**
 * @record
 */
function CalcularCotizacionServiceResponse() { }
if (false) {}
var MoneyExchangeComponent = /** @class */ (function () {
    function MoneyExchangeComponent(_formBuilder, _configService, _validators, formatterService, _userAccountService, notifications, _ticketsService, _modalService, _accountService, moneyExchangeService, _sfaConfiguration, accountConfigService) {
        var _this = this;
        this._formBuilder = _formBuilder;
        this._configService = _configService;
        this._validators = _validators;
        this.formatterService = formatterService;
        this._userAccountService = _userAccountService;
        this.notifications = notifications;
        this._ticketsService = _ticketsService;
        this._modalService = _modalService;
        this._accountService = _accountService;
        this.moneyExchangeService = moneyExchangeService;
        this._sfaConfiguration = _sfaConfiguration;
        this._unsubscribe = new rxjs__WEBPACK_IMPORTED_MODULE_6__["Subject"]();
        this.stepperLoader = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["Loader"]();
        this.showTerms = true;
        this.dollarAccounts = [];
        this.pesosAccounts = [];
        this.accounts = [];
        this.destinationAccounts = [];
        this.currencyAmountSelected = '840';
        this.currencyAmountSelectedSymbol = 'U$D';
        this.convertedAmount = 0.00;
        this.convertedAmountFormatted = '0.00';
        this.minAmount = 1;
        this.minAmountVenta = 1;
        this.maxLengthAmount = 11; //(9 enteros + los puntos separadores)
        this.validAmount = false;
        this.taxCountryAmount = '0.00';
        this.taxAFIPAmount = '0.00';
        this.totalAmount = '0.00';
        this.calcular = (/**
         * @return {?}
         */
        function () {
            /** @type {?} */
            var importe;
            /** @type {?} */
            var tipo;
            if (_this.operation === 'compra') {
                // el servicio requiere el valor en dolares
                importe = _this.currencyAmountSelected === '840' ? _this.selectedAmount : _this.convertedAmount;
                tipo = 'C';
            }
            else {
                importe = _this.currencyAmountSelected === '840' ? _this.selectedAmount : _this.convertedAmount;
                tipo = 'V';
            }
            return _this.stepperLoader
                .load(_this.moneyExchangeService.calcularCotizacion(tipo, importe).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["tap"])((/**
             * @param {?} response
             * @return {?}
             */
            function (response) {
                _this.prevCotization = {
                    importeDolares: _this.formatterService.numeric.fromNumber(response.importeDolares).formatted,
                    cotizacion: _this.formatterService.numeric.fromNumber(response.cotizacion).formatted,
                    impuestoPais: response.impuestoPais ? _this.formatterService.numeric.fromNumber(response.impuestoPais).formatted : '',
                    impuestoAfip: response.impuestoAfip ? _this.formatterService.numeric.fromNumber(response.impuestoAfip).formatted : '',
                    importePesos: _this.formatterService.numeric.fromNumber(response.importePesos).formatted,
                };
                _this.identificador = response.identificador;
            }))));
        });
        this.gettingSFA = (/**
         * @return {?}
         */
        function () {
            _this._configService.mustShowTerms(_this.termController.termID)
                .subscribe((/**
             * @param {?} mustShow
             * @return {?}
             */
            function (mustShow) {
                _this.termController.showTerms = mustShow;
            }));
            return _this.stepperLoader
                .load(_this._sfaConfiguration.getEntityAndUerConfiguration(_this.sfaOperation))
                .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["takeUntil"])(_this._unsubscribe), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["tap"])((/**
             * @param {?} data
             * @return {?}
             */
            function (data) {
                _this.sfaConfig = data.sfa;
                if (_this.sfaConfig.sfaType) { // validator numeric in case of control as soft tocken
                    // validator numeric in case of control as soft tocken
                    /** @type {?} */
                    var otpValidators = [_this._validators.required()];
                    if (_this.sfaConfig.sfaType === 'ST') {
                        otpValidators.push(_this._validators.numeric(), _this._validators.minLength(6));
                    }
                    _this.codeControl.setValidators(otpValidators);
                }
            })));
        });
        this.termsHandler = (/**
         * @return {?}
         */
        function () {
            return _this._configService.getTerms(_this.termController.termID).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["map"])((/**
             * @param {?} term
             * @return {?}
             */
            function (term) {
                _this.termController.markAsViewed(term);
                return term.content;
            })));
        });
        this.downloadHandler = (/**
         * @return {?}
         */
        function () {
            return _this._configService.downloadTyC(_this.termController.termID);
        });
        this.verifyTyC = (/**
         * @return {?}
         */
        function () {
            if (_this.showTerms && _this.termsAccepted) {
                return _this._configService.acceptTermsVersionAndGo(_this.termController.termID, _this.termController.versionRead, _this.doOperation());
            }
            else {
                return _this.doOperation();
            }
        });
        this.doOperation = (/**
         * @return {?}
         */
        function () {
            return _this.stepperLoader
                .load(_this.moneyExchangeService
                .compraVenta(_this.identificador, _this.selectedOriginAccount, _this.selectedDestinationAccount, _this.selectedCode))
                .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["tap"])((/**
             * @param {?} data
             * @return {?}
             */
            function (data) {
                _this.idOperacion = data.idOperacion;
            })), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["catchError"])((/**
             * @param {?} e
             * @return {?}
             */
            function (e) {
                if (e.error && e.error.code) {
                    _this.sfaValidationError = _this._sfaConfiguration.mustShowError(e.error.code);
                    if (_this.sfaValidationError) {
                        _this.stepper.goTo(_this.stepper.steps.length - 1);
                        e.preventErrorNotifications();
                        throw new Error("lnk-controlled");
                    }
                    else if (e.error.code === 'EX09_ERROR_MONEX_CAMBIO_COTIZACION' || e.error.code === 'EX21_ERROR_MONEX_COTIZACION_VENCIDA') {
                        _this.resetValues();
                        _this.stepper.goTo(_this.ingresarMontonStep);
                        // descomentar si no muestra el error
                        // this.notifications.error({ message: e.error.message });
                    }
                }
                throw e;
            })));
        });
        this.nextStep = (/**
         * @return {?}
         */
        function () {
            return null;
        });
        this.cerrarErrorSFA = (/**
         * @return {?}
         */
        function () {
            _this._modalService.close([{ refresh: true }]);
        });
        this.originAccountControl = this._formBuilder.control(null, [this._validators.required()]);
        this.destinationAccountControl = this._formBuilder.control(null, [this._validators.required()]);
        this.amountControl = this._formBuilder.control(null, [this._validators.required()]);
        this.termsControl = this._formBuilder.control(null, [this._validators.required()]);
        this.codeControl = this._formBuilder.control(null);
        this._currencyTypes = accountConfigService.currencys;
        this.firstStepForm = this._formBuilder.group({
            selectedOriginAccount: this.originAccountControl,
            selectedDestinationAccount: this.destinationAccountControl
        });
        this.thirdStepForm = this._formBuilder.group({
            selectedCode: this.codeControl
        });
    }
    Object.defineProperty(MoneyExchangeComponent.prototype, "selectedOriginAccount", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.originAccountControl) {
                return null;
            }
            return this.originAccountControl.value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MoneyExchangeComponent.prototype, "selectedDestinationAccount", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.destinationAccountControl) {
                return null;
            }
            return this.destinationAccountControl.value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MoneyExchangeComponent.prototype, "selectedAmount", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.amountControl) {
                return null;
            }
            return (typeof this.amountControl.value === 'string') ?
                this.formatterService.numeric.fromString(this.amountControl.value).numeric :
                this.amountControl.value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MoneyExchangeComponent.prototype, "termsAccepted", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.termsControl) {
                return null;
            }
            return this.termsControl.value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MoneyExchangeComponent.prototype, "selectedCode", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.codeControl) {
                return null;
            }
            return this.codeControl.value;
        },
        enumerable: true,
        configurable: true
    });
    /**
     * @return {?}
     */
    MoneyExchangeComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
        // this._userAccountService.getAllAccounts()
        //   .subscribe({
        //     next: (accounts: LnkAccount[]) => {
        //       this.accounts = accounts;
        //       accounts.forEach(acc => {
        //         if (acc.type.currencyCode === '032') {
        //           this.pesosAccounts.push(acc);
        //         } else {
        //           this.dollarAccounts.push(acc);
        //         }
        //       });
        var _this = this;
        //       if (this.dollarAccounts.length == 0) {
        //         this.notifications.error({ message: this.meConfig.leyendaUsuarioNoPoseeCajaAhorroDolares });
        //         this.cerrar(true);
        //       }
        //     }
        //   });
        this.stepperLoader.load(this.moneyExchangeService.getConfig()).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["concatMap"])((/**
         * @param {?} meConfig
         * @return {?}
         */
        function (meConfig) {
            _this.meConfig = meConfig;
            _this.minAmount = _this.formatterService.numeric.fromString(_this.meConfig.minimoCompraDolares).numeric;
            _this.maxAmount = _this.formatterService.numeric.fromString(_this.meConfig.maximoCompraDolares).numeric;
            _this.minAmountVenta = _this.formatterService.numeric.fromString(_this.meConfig.minimoVentaDolares).numeric;
            _this.msjErrorConversion = 'La conversion supera el limite de 11 digitos';
            return _this._accountService.getAllAccounts();
        })), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["concatMap"])((/**
         * @param {?} accounts
         * @return {?}
         */
        function (accounts) {
            _this.accounts = accounts;
            accounts.forEach((/**
             * @param {?} acc
             * @return {?}
             */
            function (acc) {
                if (acc.type.currencyCode === '032') {
                    _this.pesosAccounts.push(acc);
                }
                else {
                    _this.dollarAccounts.push(acc);
                }
            }));
            if (_this.dollarAccounts.length == 0) {
                _this.stepper.goTo(_this.errorNoPoseeCuentaDolar);
            }
            else {
                return _this.stepperLoader.load(_this.moneyExchangeService.getCotizacion());
            }
        })), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["catchError"])((/**
         * @param {?} err
         * @return {?}
         */
        function (err) {
            _this.errorResolver(err);
            throw new Error(err);
        }))).subscribe({
            next: (/**
             * @param {?} cotizacion
             * @return {?}
             */
            function (cotizacion) {
                _this.cotization = cotizacion;
                _this.cotization.cotizationCompraFormatted = _this.formatterService.numeric.fromNumber(cotizacion.cotizacionCompra).formatted;
                _this.cotization.cotizationVentaFormatted = _this.formatterService.numeric.fromNumber(cotizacion.cotizacionVenta).formatted;
            })
        }),
            Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["catchError"])((/**
             * @param {?} err
             * @return {?}
             */
            function (err) {
                _this.errorResolver(err);
                throw err;
            }));
    };
    ;
    // .subscribe({
    //   next: (meConfig: MoneyExchangeConfiguration) => {
    //     this.meConfig = meConfig;
    //     this.minAmount = this.formatterService.numeric.fromString(this.meConfig.minimoCompraDolares).numeric;
    //     this.maxAmount = this.formatterService.numeric.fromString(this.meConfig.maximoCompraDolares).numeric;
    //   }
    // }),
    // catchError((err) => {
    //   this.errorResolver(err);
    //   throw err;
    // });
    //   this.moneyExchangeService.getCotizacion().subscribe({
    //     next: (cotizacion: Cotizacion) => {
    //       this.cotization = cotizacion;
    //       this.cotization.cotizationCompraFormatted = this.formatterService.numeric.fromNumber(cotizacion.cotizacionCompra).formatted;
    //       this.cotization.cotizationVentaFormatted = this.formatterService.numeric.fromNumber(cotizacion.cotizacionVenta).formatted;
    //     }
    //   }),
    //     catchError((err) => {
    //       this.errorResolver(err);
    //       throw err;
    //     });
    // }
    // .subscribe({
    //   next: (meConfig: MoneyExchangeConfiguration) => {
    //     this.meConfig = meConfig;
    //     this.minAmount = this.formatterService.numeric.fromString(this.meConfig.minimoCompraDolares).numeric;
    //     this.maxAmount = this.formatterService.numeric.fromString(this.meConfig.maximoCompraDolares).numeric;
    //   }
    // }),
    // catchError((err) => {
    //   this.errorResolver(err);
    //   throw err;
    // });
    //   this.moneyExchangeService.getCotizacion().subscribe({
    //     next: (cotizacion: Cotizacion) => {
    //       this.cotization = cotizacion;
    //       this.cotization.cotizationCompraFormatted = this.formatterService.numeric.fromNumber(cotizacion.cotizacionCompra).formatted;
    //       this.cotization.cotizationVentaFormatted = this.formatterService.numeric.fromNumber(cotizacion.cotizacionVenta).formatted;
    //     }
    //   }),
    //     catchError((err) => {
    //       this.errorResolver(err);
    //       throw err;
    //     });
    // }
    /**
     * @return {?}
     */
    MoneyExchangeComponent.prototype.selectingOriginAcc = 
    // .subscribe({
    //   next: (meConfig: MoneyExchangeConfiguration) => {
    //     this.meConfig = meConfig;
    //     this.minAmount = this.formatterService.numeric.fromString(this.meConfig.minimoCompraDolares).numeric;
    //     this.maxAmount = this.formatterService.numeric.fromString(this.meConfig.maximoCompraDolares).numeric;
    //   }
    // }),
    // catchError((err) => {
    //   this.errorResolver(err);
    //   throw err;
    // });
    //   this.moneyExchangeService.getCotizacion().subscribe({
    //     next: (cotizacion: Cotizacion) => {
    //       this.cotization = cotizacion;
    //       this.cotization.cotizationCompraFormatted = this.formatterService.numeric.fromNumber(cotizacion.cotizacionCompra).formatted;
    //       this.cotization.cotizationVentaFormatted = this.formatterService.numeric.fromNumber(cotizacion.cotizacionVenta).formatted;
    //     }
    //   }),
    //     catchError((err) => {
    //       this.errorResolver(err);
    //       throw err;
    //     });
    // }
    /**
     * @return {?}
     */
    function () {
        // !== 032 solo hasta q el user tenga cuenta en dolares
        if (this.selectedOriginAccount.type.currencyCode === '032') {
            this.titleOperation = this.meConfig.tituloCompraDolares;
            this.operation = 'compra';
            this.sfaOperation = _link_sfa_hb3_client__WEBPACK_IMPORTED_MODULE_7__["TRANSACTION_TYPES"].DOLARES_COMPRA;
            this.destinationAccounts = this.dollarAccounts;
            this.leyendaConfirmacion = this.meConfig.leyendaConfirmacionCompraDolares;
            this.leyendaFinTransaccion = this.meConfig.leyendaFinTransaccionCompraDolares;
            this.termController = new _link_config_hb3_client__WEBPACK_IMPORTED_MODULE_16__["TermController"](_link_config_hb3_client__WEBPACK_IMPORTED_MODULE_16__["TermID"].TYC_HB3_COMPRA_DOLARES);
            this.compID = 'COMP_HB3_COMPRA_DOLARES';
            this.msjErrorImporte = 'El importe a comprar, no debe ser menor a U$D ' + this.minAmount + ' ni mayor a U$D ' + this.maxAmount + '.';
            this.labelAcreditarDebitar = 'Se van a debitar ';
        }
        else {
            this.titleOperation = this.meConfig.tituloVentaDolares;
            this.operation = 'venta';
            this.sfaOperation = _link_sfa_hb3_client__WEBPACK_IMPORTED_MODULE_7__["TRANSACTION_TYPES"].DOLARES_VENTA;
            this.destinationAccounts = this.pesosAccounts;
            this.leyendaConfirmacion = this.meConfig.leyendaConfirmacionVentaDolares;
            this.leyendaFinTransaccion = this.meConfig.leyendaFinTransaccionVentaDolares;
            this.termController = new _link_config_hb3_client__WEBPACK_IMPORTED_MODULE_16__["TermController"](_link_config_hb3_client__WEBPACK_IMPORTED_MODULE_16__["TermID"].TYC_HB3_VENTA_DOLARES);
            this.compID = 'COMP_HB3_VENTA_DOLARES';
            this.msjErrorImporte = 'El importe a vender, no debe ser menor a U$D ' + this.minAmountVenta + '.';
            this.labelAcreditarDebitar = 'Se van a acreditar ';
        }
        this.resetValues();
    };
    /**
     * @return {?}
     */
    MoneyExchangeComponent.prototype.switchCurrency = /**
     * @return {?}
     */
    function () {
        var _this = this;
        if (this.convertedAmount.toString().replace('.', '').length <= 11) {
            if (this.currencyAmountSelected === '840') {
                this.currencyAmountSelected = '032';
                this.currencyAmountSelectedSymbol = this._currencyTypes.find((/**
                 * @param {?} c
                 * @return {?}
                 */
                function (c) { return c.id === _this.currencyAmountSelected; })).symbol;
                /** @type {?} */
                var aux = this.selectedAmount;
                this.amountControl.setValue(this.formatterService.numeric.fromNumber(this.convertedAmount).formatted);
                this.convertedAmount = aux;
            }
            else if (this.currencyAmountSelected === '032') {
                this.currencyAmountSelected = '840';
                this.currencyAmountSelectedSymbol = this._currencyTypes.find((/**
                 * @param {?} c
                 * @return {?}
                 */
                function (c) { return c.id === _this.currencyAmountSelected; })).symbol;
                /** @type {?} */
                var aux = this.selectedAmount;
                this.amountControl.setValue(this.formatterService.numeric.fromNumber(this.convertedAmount).formatted);
                this.convertedAmount = aux;
            }
            this.convertedAmountFormatted = this.formatterService.numeric.fromNumber(this.convertedAmount).formatted;
        }
        else {
            this.inputAmountGhost.leaves();
            this.inputLengthGhost.enters();
        }
    };
    /**
     * @return {?}
     */
    MoneyExchangeComponent.prototype.converting = /**
     * @return {?}
     */
    function () {
        // (keyup) = "(numberControl.invalid && numberControl.value && !inputNumberGhost.isIn()) ? inputNumberGhost.enters() : numberControl.valid || !numberControl.value ? inputNumberGhost.leaves() : ''"
        this.inputLengthGhost.leaves();
        this.resolveMaxLength();
        switch (this.currencyAmountSelected) {
            case '032': // PESOS
                if (this.operation === 'compra') {
                    this.convertedAmount = this.selectedAmount / this.cotization.cotizacionCompra;
                    this.validarImporteCompra(this.convertedAmount);
                    this.taxAFIPAmount = this.formatterService.numeric
                        .fromNumber(this.selectedAmount * this.cotization.porcentajeImpuestoAfip / 100).formatted;
                    this.taxCountryAmount = this.formatterService.numeric
                        .fromNumber(this.selectedAmount * this.cotization.porcentajeImpuestoPais / 100).formatted;
                    this.totalAmount = this.formatterService.numeric
                        .fromNumber(this.selectedAmount + (this.selectedAmount * this.cotization.porcentajeImpuestoAfip / 100)
                        + (this.selectedAmount * this.cotization.porcentajeImpuestoPais / 100)).formatted;
                }
                else {
                    this.convertedAmount = this.selectedAmount / this.cotization.cotizacionVenta;
                    this.totalAmount = this.formatterService.numeric.fromNumber(this.selectedAmount).formatted;
                    this.validarImporteVenta(this.convertedAmount);
                }
                break;
            case '840': // DOLLAR
                if (this.operation === 'compra') {
                    this.validarImporteCompra(this.selectedAmount);
                    this.convertedAmount = this.cotization.cotizacionCompra * this.selectedAmount;
                    this.taxAFIPAmount = this.formatterService.numeric
                        .fromNumber(this.convertedAmount * this.cotization.porcentajeImpuestoAfip / 100).formatted;
                    this.taxCountryAmount = this.formatterService.numeric
                        .fromNumber(this.convertedAmount * this.cotization.porcentajeImpuestoPais / 100).formatted;
                    this.totalAmount = this.formatterService.numeric
                        .fromNumber(this.convertedAmount + (this.convertedAmount * this.cotization.porcentajeImpuestoAfip / 100)
                        + (this.convertedAmount * this.cotization.porcentajeImpuestoPais / 100)).formatted;
                }
                else {
                    this.convertedAmount = this.cotization.cotizacionVenta * this.selectedAmount;
                    this.totalAmount = this.formatterService.numeric.fromNumber(this.convertedAmount).formatted;
                    this.validarImporteVenta(this.selectedAmount);
                }
                break;
        }
        this.convertedAmountFormatted = this.formatterService.numeric.fromNumber(this.convertedAmount).formatted;
    };
    /**
     * @param {?} monto
     * @return {?}
     */
    MoneyExchangeComponent.prototype.validarImporteCompra = /**
     * @param {?} monto
     * @return {?}
     */
    function (monto) {
        if (this.amountControl.invalid || !(this.minAmount <= monto && monto <= this.maxAmount)) {
            if (!this.inputAmountGhost.isIn() && this.amountControl.value) {
                this.inputAmountGhost.enters();
            }
            this.validAmount = false;
        }
        else if (this.amountControl.valid) {
            this.inputAmountGhost.leaves();
            this.validAmount = true;
        }
    };
    /**
     * @param {?} monto
     * @return {?}
     */
    MoneyExchangeComponent.prototype.validarImporteVenta = /**
     * @param {?} monto
     * @return {?}
     */
    function (monto) {
        if (this.amountControl.invalid || !(this.minAmountVenta <= monto)) {
            if (!this.inputAmountGhost.isIn() && this.amountControl.value) {
                this.inputAmountGhost.enters();
            }
            this.validAmount = false;
        }
        else if (this.amountControl.valid) {
            this.inputAmountGhost.leaves();
            this.validAmount = true;
        }
    };
    /**
     * @return {?}
     */
    MoneyExchangeComponent.prototype.resolveMaxLength = /**
     * @return {?}
     */
    function () {
        this.maxLengthAmount = this.amountControl.value.includes('.') ? 11 + 3 : 11;
    };
    /**
     * @return {?}
     */
    MoneyExchangeComponent.prototype.resetValues = /**
     * @return {?}
     */
    function () {
        this.convertedAmount = 0.00;
        this.convertedAmountFormatted = '0.00';
        this.taxAFIPAmount = '0.00';
        this.taxCountryAmount = '0.00';
        this.totalAmount = '0.00';
        this.amountControl.setValue('');
        this.validAmount = false;
        this.currencyAmountSelected = '840';
        this.termsControl.setValue(false);
        this.inputAmountGhost.leaves();
        this.inputLengthGhost.leaves();
    };
    /**
     * @param {?} event
     * @return {?}
     */
    MoneyExchangeComponent.prototype.onPaste = /**
     * @param {?} event
     * @return {?}
     */
    function (event) {
        /** @type {?} */
        var pasted = event.clipboardData ? event.clipboardData.getData('text') : '';
        /** @type {?} */
        var letters = pasted.replace(/[0-9]/g, '');
        if (letters) {
            event.preventDefault();
            event.stopPropagation();
        }
    };
    /**
     * @return {?}
     */
    MoneyExchangeComponent.prototype.downloadTicket = /**
     * @return {?}
     */
    function () {
        this._ticketsService.download(this.idOperacion, this.compID)
            .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["takeUntil"])(this._unsubscribe)).subscribe((/**
         * @return {?}
         */
        function () { }));
    };
    /**
     * @param {?} refresh
     * @return {?}
     */
    MoneyExchangeComponent.prototype.cerrar = /**
     * @param {?} refresh
     * @return {?}
     */
    function (refresh) {
        this._accountService.clearCache();
        this._modalService.close([{ refresh: refresh }]);
    };
    /**
     * @param {?} error
     * @return {?}
     */
    MoneyExchangeComponent.prototype.errorResolver = /**
     * @param {?} error
     * @return {?}
     */
    function (error) {
        switch (error.error.code) {
            case 'EX03_ERROR_MONEX_USUARIO_NO_HABILITADO':
                error.preventErrorNotifications();
                this.stepper.goTo(this.errorUsuarioInhabilitado);
                break;
            case 'EX06_ERROR_MONEX_FUERA_DE_HORARIO':
                error.preventErrorNotifications();
                this.stepper.goTo(this.errorFueraRangoHorario);
                break;
            default:
                this.cerrar(true);
                break;
        }
    };
    MoneyExchangeComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-money-exchange',
                    template: "<lnk-stepper #stepper=\"stepper\" (cancel)=\"cerrar(false)\" [loader]=\"stepperLoader\">\r\n  <!-- STEP 1 -->\r\n  <lnk-step [title]='meConfig?.tituloCompraVentaDolares'>\r\n    <lnk-form class=\"d-block\">\r\n      <lnk-form-field lnkSelectField label=\"Cuenta de origen\" (changed)=\"selectingOriginAcc()\" [formControl]=\"originAccountControl\">\r\n        <lnk-select-option *ngFor=\"let acc of accounts\" [value]=\"acc\" [label]=\"acc.type.short + ' ' + acc.number + ' $'+ acc.balance\">\r\n          {{acc.type.short}} {{acc.number}} ${{acc.balance}}\r\n        </lnk-select-option>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkSelectField label=\"Cuenta de destino\" [formControl]=\"destinationAccountControl\">\r\n        <lnk-select-option *ngFor=\"let acc of destinationAccounts\" [value]=\"acc\" [label]=\"acc.type.short + ' ' + acc.number + ' $'+ acc.balance\">\r\n          {{acc.type.short}} {{acc.number}} ${{acc.balance}}\r\n        </lnk-select-option>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"text-size-1 text-gray-800 mb-3 mt-2 mr-4 lh-xs d-flex flex-column\">\r\n          <!-- <span class=\" text-size-2 text-gray-500\"\r\n            [innerHTML]=\"configuration?.subleyendaCodValGenerales | safe: 'html'\"></span> -->\r\n          <span [innerHTML]=\"meConfig?.leyendaInformativaCompraVentaDolares | safe: 'html'\"></span>\r\n          <!-- <span><br><br>\r\n            Seg\u00FAn la comunicaci\u00F3n <b>A7001</b> del <b>BCRA</b> y a modificatorias/\r\n            complementarias, si <b>compr\u00E1s d\u00F3lares tendr\u00E1s que esperar\r\n              90 d\u00EDas para</b>:<br><br>\r\n            - Vender t\u00EDtulos valores con liquidaci\u00F3n en d\u00F3lares.\r\n            Esto incluye la liquidaci\u00F3n de transferencias contra pago en\r\n            d\u00F3lares en el mercado local o internacional.<br><br>\r\n            - Transferir t\u00EDtulos valores a depositarios del exterior.\r\n          </span> -->\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"gettingSFA\" [disableNext]=\"firstStepForm.invalid\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n  <!-- STEP 2 -->\r\n  <lnk-step [title]=\"titleOperation\" #ingresarMontonStep=\"step\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column lnk-field-accessor my-2\">\r\n          <span class=\"font-weight-bold text-size-2 text-gray-900 transitive-all ml-1 pl-3 pr-1\">Importe</span>\r\n\r\n          <div class=\"lnk-select-field border m-1 d-flex flex-column bg-white\">\r\n            <div class=\"lnk-select-header ml-3 d-flex align-items-center text-size-2 text-gray-800\">\r\n              <div class=\"d-flex justify-content-center\">\r\n                <span>{{currencyAmountSelectedSymbol}}</span>\r\n              </div>\r\n              <input [formControl]=\"amountControl\" (keyup)=\"converting()\" mask=\"separator.2\" thousandSeparator=\".\"\r\n                [maxlength]=\"maxLengthAmount\" class=\"outline-none bg-white text-size-2 text-gray-800 m-1 d-flex overflow-hidden transitive-all\">\r\n              <div (click)=\"switchCurrency()\" class=\"lnk-select-chevron text-primary d-flex justify-content-center border-left border-gray-200\">\r\n                <svg-icon class=\"align-self-center\" src=\"assets/icons/change.svg\">\r\n                </svg-icon>\r\n              </div>\r\n            </div>\r\n          </div>\r\n\r\n\r\n          <lnk-hollow>\r\n            <div lnkGhost lnkGhostAppearance flexible=\"height\" #inputAmountGhost=\"ghost\" in=\"fromLeft\" out=\"toLeft\"\r\n              state=\"out\" flexible=\"height\" class=\"lnk-field-error pl-1 ml-3 pb-1 mr-1 text-danger text-size-1 overflow-hidden\">\r\n              <span>{{msjErrorImporte}}</span>\r\n            </div>\r\n            <div lnkGhost lnkGhostAppearance flexible=\"height\" #inputLengthGhost=\"ghost\" in=\"fromLeft\" out=\"toLeft\"\r\n              state=\"out\" flexible=\"height\" class=\"lnk-field-error pl-1 ml-3 pb-1 mr-1 text-danger text-size-1 overflow-hidden\">\r\n              <span>{{msjErrorConversion}}</span>\r\n            </div>\r\n          </lnk-hollow>\r\n\r\n\r\n\r\n          <div class=\"align-self-center\">\r\n            <span *ngIf=\"this.currencyAmountSelected !== '840'\" class=\"text-size-2 text-gray-800\">Importe en\r\n              d\u00F3lares&nbsp;&nbsp;<b>U$D&nbsp;{{convertedAmountFormatted}}</b>\r\n            </span>\r\n            <span *ngIf=\"this.currencyAmountSelected !== '032'\" class=\"text-size-2 text-gray-800\">Importe en\r\n              pesos&nbsp;&nbsp;<b>$&nbsp;{{convertedAmountFormatted}}</b>\r\n            </span>\r\n          </div>\r\n        </div>\r\n\r\n        <div class=\"d-flex flex-column my-4 mx-2\">\r\n          <ng-container *ngIf=\"operation === 'venta'\">\r\n            <div class=\"d-flex justify-content-between my-1 text-size-2 text-gray-900\">\r\n              <span>Cotizaci\u00F3n del d\u00EDa</span><span>$ {{cotization?.cotizationVentaFormatted}}</span>\r\n            </div>\r\n          </ng-container>\r\n          <ng-container *ngIf=\"operation === 'compra'\">\r\n            <div class=\"d-flex justify-content-between my-1 text-size-2 text-gray-900\">\r\n              <span>Cotizaci\u00F3n del d\u00EDa</span><span>$ {{cotization?.cotizationCompraFormatted}}</span>\r\n            </div>\r\n            <hr class=\"p-0 my-1 d-block w-100\">\r\n            <div class=\"d-flex justify-content-between my-1 text-size-2 text-gray-900\">\r\n              <span>Impuesto PAIS</span><span>{{cotization?.porcentajeImpuestoPais}}%</span>\r\n            </div>\r\n            <hr class=\"p-0 my-1 d-block w-100\">\r\n            <div class=\"d-flex justify-content-between my-1 text-size-2 text-gray-900\">\r\n              <span>RG 5450/23 (100% + 25%)</span><span>{{cotization?.porcentajeImpuestoAfip}}%</span>\r\n            </div>\r\n            <hr class=\"p-0 my-1 d-block w-100\">\r\n            <div class=\"d-flex justify-content-between my-1 text-size-2 text-gray-900\">\r\n              <span>Total impuesto PAIS</span><span>$ {{taxCountryAmount}}</span>\r\n            </div>\r\n            <hr class=\"p-0 my-1 d-block w-100\">\r\n            <div class=\"d-flex justify-content-between my-1 text-size-2 text-gray-900\">\r\n              <span>Total Retenci\u00F3n AFIP</span><span>$ {{taxAFIPAmount}}</span>\r\n            </div>\r\n          </ng-container>\r\n\r\n          <hr class=\"p-0 my-1 d-block w-100\">\r\n          <div class=\"d-flex justify-content-between my-1 text-size-3 text-primary\">\r\n            <span class=\"font-weight-bold\">Total a debitar</span><span class=\"font-weight-bold\">$\r\n              {{totalAmount}}</span>\r\n          </div>\r\n          <div *ngIf=\"operation === 'venta'\" class=\"d-flex justify-content-between my-1 text-size-3 text-primary\">\r\n            <span class=\"font-weight-bold\">Total a acreditar</span><span class=\"font-weight-bold\">$\r\n              {{totalAmount}}</span>\r\n          </div>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"calcular\" [disableNext]=\"amountControl.invalid || amountControl.value === 0 || !validAmount\">\r\n      </lnk-form-field>\r\n      <!-- <div lnkHollow>\r\n        <div lnkGhost lnkGhostAppearance #inputNumberGhost=\"ghost\" in=\"fromLeft\" out=\"toLeft\" state=\"out\"\r\n          flexible=\"height\" class=\"overflow-hidden\">\r\n          <span>{{amountControl.errors?.description}}</span>\r\n        </div>\r\n      </div> -->\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n\r\n  <lnk-step [title]=\"leyendaConfirmacion\">\r\n    <lnk-form class=\"d-block\">\r\n      <lnk-form-field lnkGroupField [hoverable]=\"false\">\r\n        <lnk-form-field lnkDisplayField label=\"Importe\" value=\"U$D {{prevCotization?.importeDolares}}\">\r\n        </lnk-form-field>\r\n        <lnk-form-field lnkDisplayField label=\"Cuenta de origen\" value=\"{{selectedOriginAccount?.type?.short}} {{selectedOriginAccount?.number}}\">\r\n        </lnk-form-field>\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkGroupField [hoverable]=\"false\">\r\n        <lnk-form-field lnkDisplayField label=\"Cotizaci\u00F3n\" value=\"$ {{prevCotization?.cotizacion}}\">\r\n        </lnk-form-field>\r\n        <lnk-form-field lnkDisplayField label=\"Cuenta de destino\" value=\"{{selectedDestinationAccount?.type?.short}} {{selectedDestinationAccount?.number}}\">\r\n        </lnk-form-field>\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkGroupField *ngIf=\"operation === 'compra'\" [hoverable]=\"false\">\r\n        <lnk-form-field lnkDisplayField label=\"Total impuesto PAIS\" value=\"$ {{prevCotization?.impuestoPais}}\">\r\n        </lnk-form-field>\r\n        <lnk-form-field lnkDisplayField label=\"Total retenci\u00F3n AFIP\" value=\"$ {{prevCotization?.impuestoAfip}}\">\r\n        </lnk-form-field>\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkGroupField [hoverable]=\"false\">\r\n        <lnk-form-field lnkDisplayField label=\"{{labelAcreditarDebitar}}\" value=\"$ {{prevCotization?.importePesos}}\">\r\n        </lnk-form-field>\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field *ngIf=\"termController?.showTerms\" lnkTermsField [formControl]=\"termsControl\" [termsHandler]=\"termsHandler\"\r\n        [downloadHandler]=\"downloadHandler\">\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"sfaConfig?.sfaType?nextStep:verifyTyC\" [nextLabel]=\"sfaConfig?.sfaType?'Continuar':'Confirmar'\"\r\n        [disableNext]=\"termController?.showTerms && !termsAccepted\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step *ngIf=\"sfaConfig?.sfaType === 'ST' \" [title]=\"sfaConfig?.messages?.leyendaCodigoValidacion\" (opened)=\"codeForm.next()\">\r\n    <lnk-form #codeForm=\"form\" class=\"mt-4\">\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"mb-3 mt-2 text-center\">\r\n          <span class=\" text-size-3\" [innerHTML]=\"sfaConfig?.messages?.subleyendaCodValGenerales | safe: 'html'\"></span>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkPinCodeField label=\"C\u00F3digo\" [formControl]=\"codeControl\" [totalInputs]='6'>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"verifyTyC\" [disableNext]=\"thirdStepForm.invalid\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step [title]=\"sfaConfig?.messages?.leyendaClaveBasicaGenerales\" *ngIf=\"sfaConfig?.sfaType === 'CB' \">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <label class=\" text-size-2 font-weight-bold ml-3\">Contrase\u00F1a</label>\r\n        <lnk-password-field #passField [formControl]=\"codeControl\" [placeHolder]=\"'Ingresa tu contrase\u00F1a'\"\r\n          [showStrongCheck]=\"false\">\r\n        </lnk-password-field>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"verifyTyC\" nextLabel=\"Confirmar\" prevLabel=\"Volver\" [disableNext]=\"codeControl.invalid\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n  <lnk-step [showBackground]=\"true\" [showCancel]=\"false\" [showStatus]=\"false\" [showIndex]=\"false\">\r\n    <lnk-form class=\"lnk-confirm-form\">\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column align-items-center justify-content-center text-white mb-5\">\r\n          <svg-icon src=\"assets/icons/check.svg\" class=\"icon-success\"></svg-icon>\r\n          <span class=\"text-size-5 text-center font-weight-bold mt-4\" [innerHtml]=\"leyendaFinTransaccion | safe: 'html'\"></span>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex justify-content-center text-white mt-5\">\r\n          <a href=\"javascript:;\" class=\"text-white text-size-1 mb-3\" (click)=\"downloadTicket()\">\r\n            <svg-icon class=\"text-white\" src=\"assets/icons/download.svg\" [svgStyle]=\"{ 'width.px':12 }\">\r\n            </svg-icon>\r\n            <span class=\"ml-2 text-size-1\">DESCARGAR</span>\r\n          </a>\r\n        </div>\r\n        <div class=\"d-flex justify-content-center text-white mt-2 mb-4\">\r\n          <button class=\"btn btn-outline-white hover-text-white text-size-1 py-2 px-3\" (click)=\"cerrar(true)\">FINALIZAR</button>\r\n        </div>\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n  <lnk-step #errorUsuarioInhabilitado=\"step\" [showStatus]=\"false\" [showIndex]=\"false\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column justify-content-center align-items-center text-center\">\r\n          <svg-icon src=\"assets/icons/alert.svg\" class=\"text-danger\"></svg-icon>\r\n          <span class=\"text-size-5 mt-4 mb-5\">No te encontr\u00E1s habilitado para realizar esta operaci\u00F3n.\r\n            Comunicate con\r\n            nosotros para m\u00E1s informaci\u00F3n.</span>\r\n        </div>\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n  <lnk-step #errorFueraRangoHorario=\"step\" [showStatus]=\"false\" [showIndex]=\"false\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column justify-content-center align-items-center text-center\">\r\n          <svg-icon src=\"assets/icons/alert.svg\" class=\"text-danger\"></svg-icon>\r\n          <span class=\"mt-4 mb-5\">Te encontr\u00E1s fuera del horario habilitado para esta operaci\u00F3n. Volv\u00E9 a\r\n            intentar en\r\n            d\u00EDas\r\n            h\u00E1biles de 10:00 a 16.30 hs.</span>\r\n        </div>\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n  <lnk-step #errorNoPoseeCuentaDolar=\"step\" [showStatus]=\"false\" [showIndex]=\"false\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column justify-content-center align-items-center text-center\">\r\n          <svg-icon src=\"assets/icons/alert.svg\" class=\"text-danger\"></svg-icon>\r\n          <span class=\"mt-4 mb-5\">{{meConfig?.leyendaUsuarioNoPoseeCajaAhorroDolares}}</span>\r\n        </div>\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n  <lnk-step [showStatus]=\"false\" [showIndex]=\"false\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <sfa-activation-request [sfaError]=\"sfaValidationError\"></sfa-activation-request>\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n</lnk-stepper>\r\n"
                }] }
    ];
    /** @nocollapse */
    MoneyExchangeComponent.ctorParameters = function () { return [
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] },
        { type: _link_config_hb3_client__WEBPACK_IMPORTED_MODULE_16__["GeneralConfigService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkValidatorsService"] },
        { type: _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_9__["LnkFormatService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__["UserAccountService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkNotificationService"] },
        { type: _link_tickets_hb3_client__WEBPACK_IMPORTED_MODULE_15__["TicketsService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkBaseModalService"] },
        { type: _link_accounts_hb3_client__WEBPACK_IMPORTED_MODULE_8__["AccountsService"] },
        { type: _link_money_exchange_hb3_client__WEBPACK_IMPORTED_MODULE_14__["MoneyExchangeService"] },
        { type: _link_sfa_hb3_client__WEBPACK_IMPORTED_MODULE_7__["SfaConfigurationsService"] },
        { type: _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_9__["AccountConfigService"] }
    ]; };
    MoneyExchangeComponent.propDecorators = {
        stepper: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['stepper', { static: true },] }],
        ingresarMontonStep: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['ingresarMontonStep', { static: false },] }],
        errorUsuarioInhabilitado: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['errorUsuarioInhabilitado', { static: false },] }],
        errorFueraRangoHorario: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['errorFueraRangoHorario', { static: false },] }],
        errorNoPoseeCuentaDolar: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['errorNoPoseeCuentaDolar', { static: false },] }],
        inputAmountGhost: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['inputAmountGhost', { static: false, read: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["GhostDirective"] },] }],
        inputLengthGhost: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['inputLengthGhost', { static: false, read: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["GhostDirective"] },] }]
    };
    return MoneyExchangeComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/unlink-soft-token/unlink-soft-token.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var UnlinkSoftTokenComponent = /** @class */ (function () {
    function UnlinkSoftTokenComponent(_configUser, _modalService, sfaConfigurationServices) {
        var _this = this;
        this._configUser = _configUser;
        this._modalService = _modalService;
        this.sfaConfigurationServices = sfaConfigurationServices;
        this._unsubscribe = new rxjs__WEBPACK_IMPORTED_MODULE_6__["Subject"]();
        this.configuration = new _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__["UserConfiguration"]();
        this.stepperLoader = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["Loader"]();
        this._unsuscribe = new rxjs__WEBPACK_IMPORTED_MODULE_6__["Subject"]();
        this.unLinkST = (/**
         * @return {?}
         */
        function () {
            if (_this.configuration !== null) {
                return _this.sfaConfigurationServices.unLinkSofToken()
                    .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["takeUntil"])(_this._unsubscribe));
            }
        });
    }
    /**
     * @return {?}
     */
    UnlinkSoftTokenComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
        var _this = this;
        this.stepperLoader.load(this._configUser.getConfigurations()).subscribe({
            next: (/**
             * @param {?} config
             * @return {?}
             */
            function (config) {
                _this.configuration = config;
            })
        });
    };
    /**
     * @param {?} refresh
     * @return {?}
     */
    UnlinkSoftTokenComponent.prototype.close = /**
     * @param {?} refresh
     * @return {?}
     */
    function (refresh) {
        this._modalService.close([refresh]);
    };
    /**
     * @return {?}
     */
    UnlinkSoftTokenComponent.prototype.ngOnDestroy = /**
     * @return {?}
     */
    function () {
        this._unsuscribe.next();
        this._unsuscribe.complete();
    };
    UnlinkSoftTokenComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-unlink-soft-token',
                    template: "<lnk-stepper [showStatus]=\"false\" (cancel)=\"close(false)\" [loader]=\"stepperLoader\">\r\n    <lnk-step [title]=\"configuration?.leyendaDesvincularSoftTokenEST\">\r\n        <lnk-form>\r\n            <lnk-form-field lnkButtonsField [prevLabel]=\"'Cancelar'\" [nextHandler]=\"unLinkST\" [nextLabel]=\"'CONFIRMAR'\">\r\n            </lnk-form-field>\r\n        </lnk-form>\r\n    </lnk-step>\r\n    <lnk-step [showBackground]=\" true\" [showCancel]=\"false\" [showStatus]=\"false\" [showIndex]=\"false\">\r\n        <lnk-form class=\"lnk-confirm-form\">\r\n            <lnk-form-field lnkTemplateField>\r\n                <div class=\"d-flex flex-column align-items-center justify-content-center text-white mb-5\">\r\n                    <svg-icon src=\"assets/icons/check.svg\"></svg-icon>\r\n                    <span class=\"text-size-5 font-weight-bold mt-4\" [innerHTML]=\"configuration?.leyendaTokenDesvinculadoOKEST | safe: 'html'\"></span>\r\n                </div>\r\n            </lnk-form-field>\r\n            <lnk-form-field lnkTemplateField>\r\n                <div class=\"d-flex justify-content-center text-white mt-5 mb-4\">\r\n                    <button class=\"btn btn-outline-white hover-text-white text-size-1 py-2 px-3 text-uppercase\" (click)=\"close(false)\">Finalizar</button>\r\n                </div>\r\n            </lnk-form-field>\r\n        </lnk-form>\r\n    </lnk-step>\r\n</lnk-stepper>"
                }] }
    ];
    /** @nocollapse */
    UnlinkSoftTokenComponent.ctorParameters = function () { return [
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_10__["UserConfigurationsService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkBaseModalService"] },
        { type: _link_sfa_hb3_client__WEBPACK_IMPORTED_MODULE_7__["SfaConfigurationsService"] }
    ]; };
    return UnlinkSoftTokenComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/external-url-modal/external-url-modal.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var ExternalUrlModalComponent = /** @class */ (function () {
    function ExternalUrlModalComponent(productService, _modalService, _configService, _formatService) {
        var _this = this;
        this.productService = productService;
        this._modalService = _modalService;
        this._configService = _configService;
        this._formatService = _formatService;
        this.loader = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["Loader"]();
        this.cancelHandler = (/**
         * @return {?}
         */
        function () {
            _this.close();
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_6__["of"])();
        });
        this.getExternalUrl = (/**
         * @return {?}
         */
        function () {
            return _this.loader.load(_this.productService.getExternalUrl(_this.transaction)).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["map"])((/**
             * @param {?} data
             * @return {?}
             */
            function (data) {
                window.open(data.url, '_blank');
                _this._modalService.close();
            })));
        });
    }
    /**
     * @return {?}
     */
    ExternalUrlModalComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
    };
    /**
     * @return {?}
     */
    ExternalUrlModalComponent.prototype.close = /**
     * @return {?}
     */
    function () {
        this._modalService.close();
    };
    ExternalUrlModalComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-external-url',
                    template: "<lnk-stepper #stepper [loader]=\"loader\" (cancel)=\"close()\">\r\n  <lnk-step title=\"Est\u00E1s por acceder a un sitio externo\r\n  a tu Home Banking\" [showIndex]=\"false\" [showStatus]=\"false\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column loan-type-container text-center my-2\">\r\n          Tu sesi\u00F3n permanecer\u00E1 abierta\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"getExternalUrl\" [forcePrev]=\"true\" [nextLabel]=\"'continuar'\"\r\n        [prevLabel]=\"'cancelar'\" [prevHandler]=\"cancelHandler\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n</lnk-stepper>\r\n"
                }] }
    ];
    /** @nocollapse */
    ExternalUrlModalComponent.ctorParameters = function () { return [
        { type: _link_products_hb3_client__WEBPACK_IMPORTED_MODULE_17__["ProductsServices"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkBaseModalService"] },
        { type: _link_config_hb3_client__WEBPACK_IMPORTED_MODULE_16__["GeneralConfigService"] },
        { type: _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_9__["LnkFormatService"] }
    ]; };
    ExternalUrlModalComponent.propDecorators = {
        transaction: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }]
    };
    return ExternalUrlModalComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/on-boarding/on-boarding.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var OnBoardingComponent = /** @class */ (function () {
    function OnBoardingComponent(_modalService) {
        var _this = this;
        this._modalService = _modalService;
        this.nextStep = (/**
         * @return {?}
         */
        function () {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_6__["of"])();
        });
        this.closeModal = (/**
         * @return {?}
         */
        function () {
            _this._modalService.close([{ refresh: false }]);
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_6__["of"])();
        });
    }
    /**
     * @return {?}
     */
    OnBoardingComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
    };
    OnBoardingComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-on-boarding',
                    template: "<lnk-stepper #stepper=\"stepper\" (cancel)=\"closeModal()\">\r\n  <lnk-step *ngIf=\"generalConfig?.visibilidadPasoUnoOnboarding === 'true'\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column justify-content-center align-items-center\">\r\n          <svg-icon src=\"assets/icons/onboarding-1.svg\"\r\n            class=\"d-flex justify-content-center align-items-center w-80 h-80\"></svg-icon>\r\n          <span class=\"my-3 text-primary text-size-4 font-weight-bold\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingTituloBienvenida | safe: 'html'\"></span>\r\n          <span class=\"my-2 text-center text-size-3\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingInfoUno | safe: 'html'\"></span>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"stepper.hasNext() ? nextStep : closeModal\"\r\n        [nextLabel]=\"stepper.hasNext() ? 'Continuar' : 'Finalizar'\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step *ngIf=\"generalConfig?.visibilidadPasoDosOnboarding === 'true'\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column justify-content-center align-items-center\">\r\n          <svg-icon src=\"assets/icons/onboarding-2.svg\"\r\n            class=\"d-flex justify-content-center align-items-center w-80 h-80 my-3\"></svg-icon>\r\n          <span class=\"my-3 text-primary text-size-4 font-weight-bold\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingTituloToken | safe: 'html'\"></span>\r\n          <span class=\"my-2 text-center text-size-3\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingInfoDos | safe: 'html'\"></span>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"stepper.hasNext() ? nextStep : closeModal\"\r\n        [nextLabel]=\"stepper.hasNext() ? 'Continuar' : 'Finalizar'\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step *ngIf=\"generalConfig?.visibilidadPasoTresOnboarding === 'true'\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column justify-content-center align-items-center\">\r\n          <svg-icon src=\"assets/icons/onboarding-3.svg\"\r\n            class=\"d-flex justify-content-center align-items-center w-80 h-80\"></svg-icon>\r\n          <span class=\"my-3 text-primary text-size-4 font-weight-bold\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingTituloActivacion | safe: 'html'\"></span>\r\n          <span class=\"my-2 text-center text-size-3\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingInfoTres | safe: 'html'\"></span>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"stepper.hasNext() ? nextStep : closeModal\"\r\n        [nextLabel]=\"stepper.hasNext() ? 'Continuar' : 'Finalizar'\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step *ngIf=\"generalConfig?.visibilidadPasoCuatroOnboarding === 'true'\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column justify-content-center align-items-center\">\r\n          <svg-icon src=\"assets/icons/onboarding-4.svg\"\r\n            class=\"d-flex justify-content-center align-items-center w-80 h-80 mb-2\"></svg-icon>\r\n          <span class=\"my-3 text-primary text-size-4 font-weight-bold\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingUsoToken | safe: 'html'\"></span>\r\n          <span class=\"my-2 text-center text-size-3\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingInfoCuatro | safe: 'html'\"></span>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"stepper.hasNext() ? nextStep : closeModal\"\r\n        [nextLabel]=\"stepper.hasNext() ? 'Continuar' : 'Finalizar'\" prevLabel=\"Volver\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step *ngIf=\"generalConfig?.visibilidadPasoCincoOnboarding === 'true'\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column justify-content-center align-items-center\">\r\n          <svg-icon src=\"assets/icons/onboarding-5.svg\"\r\n            class=\"d-flex justify-content-center align-items-center w-80 h-80 mb-2\"></svg-icon>\r\n          <span class=\"my-3 text-primary text-size-4 font-weight-bold\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingTituloTransferencia | safe: 'html'\"></span>\r\n          <span class=\"my-2 text-center text-size-3\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingInfoCinco | safe: 'html'\"></span>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"stepper.hasNext() ? nextStep : closeModal\"\r\n        [nextLabel]=\"stepper.hasNext() ? 'Continuar' : 'Finalizar'\" prevLabel=\"Volver\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step *ngIf=\"generalConfig?.visibilidadPasoSeisOnboarding === 'true'\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column justify-content-center align-items-center\">\r\n          <svg-icon src=\"assets/icons/onboarding-6.svg\"\r\n            class=\"d-flex justify-content-center align-items-center w-80 h-80 mb-2\"></svg-icon>\r\n          <span class=\"my-3 text-primary text-size-4 font-weight-bold\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingTituloPagos | safe: 'html'\"></span>\r\n          <span class=\"my-2 text-center text-size-3\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingInfoSeis | safe: 'html'\"></span>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"stepper.hasNext() ? nextStep : closeModal\"\r\n        [nextLabel]=\"stepper.hasNext() ? 'Continuar' : 'Finalizar'\" prevLabel=\"Volver\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step *ngIf=\"generalConfig?.visibilidadPasoSieteOnboarding === 'true'\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column justify-content-center  align-items-center\">\r\n          <svg-icon src=\"assets/icons/onboarding-7.svg\"\r\n            class=\"d-flex justify-content-center align-items-center w-80 h-80 mb-2\"></svg-icon>\r\n          <span class=\"my-3 text-primary text-size-4 font-weight-bold\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingTituloCtasYTarjetas | safe: 'html'\"></span>\r\n          <span class=\"my-2 text-center text-size-3\"\r\n            [innerHtml]=\"generalConfig?.leyendaOnboardingInfoSiete | safe: 'html'\"></span>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"stepper.hasNext() ? nextStep : closeModal\"\r\n        [nextLabel]=\"stepper.hasNext() ? 'Continuar' : 'Finalizar'\" prevLabel=\"Volver\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n</lnk-stepper>"
                }] }
    ];
    /** @nocollapse */
    OnBoardingComponent.ctorParameters = function () { return [
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["LnkBaseModalService"] }
    ]; };
    OnBoardingComponent.propDecorators = {
        stepper: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['stepper', { static: true },] }],
        configuration: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }],
        generalConfig: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }]
    };
    return OnBoardingComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/logged-user-hb3-routes.module.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var LoggedUserRoutesModule = /** @class */ (function () {
    function LoggedUserRoutesModule() {
    }
    LoggedUserRoutesModule.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"], args: [{
                    declarations: [
                        LoggedUserRoutesComponent,
                        ChangePasswordComponent,
                        ChangeUsernameComponent,
                        MoneyExchangeComponent,
                        UnlinkSoftTokenComponent,
                        ExternalUrlModalComponent,
                        OnBoardingComponent
                    ],
                    imports: [
                        ngx_mask__WEBPACK_IMPORTED_MODULE_5__["NgxMaskModule"].forChild(),
                        _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["CoreSdkModule"],
                        _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_3__["GhostModule"],
                        _angular_common__WEBPACK_IMPORTED_MODULE_1__["CommonModule"],
                        _angular_forms__WEBPACK_IMPORTED_MODULE_2__["ReactiveFormsModule"],
                        _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_4__["BootstrapUixModule"],
                        _angular_router__WEBPACK_IMPORTED_MODULE_11__["RouterModule"],
                    ],
                    providers: [
                        UserConfigResolverService,
                        AccountConfigResolverService,
                        NotificationToolResolverService,
                    ],
                    exports: [
                        LoggedUserRoutesComponent,
                    ]
                },] }
    ];
    return LoggedUserRoutesModule;
}());

/**
 * @fileoverview added by tsickle
 * Generated from: public-api.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */

/**
 * @fileoverview added by tsickle
 * Generated from: link-logged-user-hb3-bootstrap-routes.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */


//# sourceMappingURL=link-logged-user-hb3-bootstrap-routes.js.map


/***/ }),

/***/ "./src/app/loader/loader-routing.module.ts":
/*!*************************************************!*\
  !*** ./src/app/loader/loader-routing.module.ts ***!
  \*************************************************/
/*! exports provided: LoaderRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LoaderRoutingModule", function() { return LoaderRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _link_ng_hb3_bootstrap_layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @link-ng/hb3-bootstrap-layout */ "./node_modules/@link-ng/hb3-bootstrap-layout/fesm5/link-ng-hb3-bootstrap-layout.js");
/* harmony import */ var _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @link-ng/core-sdk */ "./node_modules/@link-ng/core-sdk/fesm5/link-ng-core-sdk.js");
/* harmony import */ var _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @link-ng/busyness-sdk */ "./node_modules/@link-ng/busyness-sdk/fesm5/link-ng-busyness-sdk.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @link-ng/bootstrap-uix */ "./node_modules/@link-ng/bootstrap-uix/fesm5/link-ng-bootstrap-uix.js");
/* harmony import */ var _link_logged_user_hb3_bootstrap_routes__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @link/logged-user-hb3-bootstrap-routes */ "./node_modules/@link/logged-user-hb3-bootstrap-routes/fesm5/link-logged-user-hb3-bootstrap-routes.js");










/**
 * En estas rutas se configura el layout. El mismo debe ser compatible con el de uix configurado en la definicion del modulo.
 */
var routes = [
    {
        path: 'app',
        redirectTo: 'app/dashboard',
        pathMatch: 'full'
    },
    {
        path: 'join',
        redirectTo: 'join/dashboard',
        pathMatch: 'full'
    },
    {
        path: 'auth',
        redirectTo: 'auth/login',
        pathMatch: 'full'
    },
    {
        path: 'migrate',
        redirectTo: 'migrate',
        pathMatch: 'full'
    },
    {
        path: '',
        component: _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_8__["LnkRootComponent"],
        resolve: [_link_logged_user_hb3_bootstrap_routes__WEBPACK_IMPORTED_MODULE_9__["UserConfigResolverService"], _link_logged_user_hb3_bootstrap_routes__WEBPACK_IMPORTED_MODULE_9__["AccountConfigResolverService"]],
        data: {
            canDeactivateChild: [_link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkDeactivationGuardService"]],
            splash: {
                component: _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_8__["SplashComponent"],
                '/hb/auth': { component: _link_ng_hb3_bootstrap_layout__WEBPACK_IMPORTED_MODULE_3__["UnloggedLayoutSplashComponent"] },
            }
        },
        children: [
            {
                path: '',
                component: _link_logged_user_hb3_bootstrap_routes__WEBPACK_IMPORTED_MODULE_9__["LoggedUserRoutesComponent"],
                canLoad: [_link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkAuthGuardService"], _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkActivationGuardService"], _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkUnMingratedGuardService"]],
                canActivate: [_link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkAuthGuardService"], _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkActivationGuardService"], _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkUnMingratedGuardService"]],
                runGuardsAndResolvers: 'always',
                children: [
                    {
                        path: 'app',
                        component: _link_ng_hb3_bootstrap_layout__WEBPACK_IMPORTED_MODULE_3__["LoggedLayoutComponent"],
                        data: {
                            splash: {
                                component: _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_8__["SplashComponent"]
                            }
                        },
                        loadChildren: function () { return __webpack_require__.e(/*! import() */ 3).then(__webpack_require__.bind(null, /*! ./logged/logged-routing.module */ "./src/app/loader/logged/logged-routing.module.ts")).then(function (m) { return m.LoggedRoutingModule; }); }
                    },
                ]
            },
            {
                path: 'join',
                component: _link_ng_hb3_bootstrap_layout__WEBPACK_IMPORTED_MODULE_3__["UnactivatedLayoutComponent"],
                canLoad: [_link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkAuthGuardService"], _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkUnMingratedGuardService"]],
                canActivate: [_link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkAuthGuardService"], _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkUnMingratedGuardService"]],
                runGuardsAndResolvers: 'always',
                loadChildren: function () { return __webpack_require__.e(/*! import() */ 16).then(__webpack_require__.bind(null, /*! ./unactivated/unactivated-routing.module */ "./src/app/loader/unactivated/unactivated-routing.module.ts")).then(function (m) { return m.UnactivatedRoutingModule; }); }
            },
            {
                path: 'auth',
                component: _link_ng_hb3_bootstrap_layout__WEBPACK_IMPORTED_MODULE_3__["UnloggedLayoutComponent"],
                canLoad: [_link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkLoggedGuardService"]],
                canActivate: [_link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkLoggedGuardService"]],
                runGuardsAndResolvers: 'always',
                loadChildren: function () { return __webpack_require__.e(/*! import() */ 17).then(__webpack_require__.bind(null, /*! ./unlogged/unlogged-routing.module */ "./src/app/loader/unlogged/unlogged-routing.module.ts")).then(function (m) { return m.UnloggedRoutingModule; }); }
            },
            {
                path: 'migrate',
                component: _link_ng_hb3_bootstrap_layout__WEBPACK_IMPORTED_MODULE_3__["UnloggedLayoutComponent"],
                canLoad: [_link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkAuthGuardService"]],
                canActivate: [_link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["LnkAuthGuardService"]],
                loadChildren: function () { return __webpack_require__.e(/*! import() */ 14).then(__webpack_require__.bind(null, /*! ./migrate/migrate-routing.module */ "./src/app/loader/migrate/migrate-routing.module.ts")).then(function (m) { return m.MigrateRoutingModule; }); }
            }
        ]
    },
    {
        path: '**',
        redirectTo: 'app/dashboard',
        pathMatch: 'full'
    }
];
/**
 * Agregar y configurar en este módulo todas las dependencias globales de la aplicacion.
 * Ejemplo, core sdk, busyness sdk, layout, uix
 */
var LoaderRoutingModule = /** @class */ (function () {
    function LoaderRoutingModule() {
    }
    LoaderRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_7__["CommonModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_6__["ReactiveFormsModule"],
                _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["GhostModule"],
                _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["CoreSdkModule"],
                _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_8__["BootstrapUixModule"],
                _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_5__["BusynessSdkModule"],
                _link_ng_hb3_bootstrap_layout__WEBPACK_IMPORTED_MODULE_3__["LayoutModule"],
                _angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes),
                _link_logged_user_hb3_bootstrap_routes__WEBPACK_IMPORTED_MODULE_9__["LoggedUserRoutesModule"]
            ]
        })
    ], LoaderRoutingModule);
    return LoaderRoutingModule;
}());



/***/ })

}]);