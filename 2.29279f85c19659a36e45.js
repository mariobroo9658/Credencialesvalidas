(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[2],{

/***/ "./node_modules/@link/auth-hb3-bootstrap-routes/fesm5/link-auth-hb3-bootstrap-routes.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@link/auth-hb3-bootstrap-routes/fesm5/link-auth-hb3-bootstrap-routes.js ***!
  \**********************************************************************************************/
/*! exports provided: AuthHb3RoutesModule, ɵa, ɵb, ɵc, ɵd, ɵe, ɵf, ɵg, ɵh, ɵi, ɵj, ɵk, ɵl */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AuthHb3RoutesModule", function() { return AuthHb3RoutesModule; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵa", function() { return LoginComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵb", function() { return CaptchaComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵc", function() { return ResetDashboardComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵd", function() { return ENABLE_UNLOCK_USER; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵe", function() { return ENABLE_RESET_PASSWORD; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵf", function() { return ENABLE_RESET_USER; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵg", function() { return ResetPasswordComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵh", function() { return UnlockUserComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵi", function() { return ResetUserComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵj", function() { return ExpiredPasswordComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵk", function() { return SugestionPasswordComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵl", function() { return ActiveSessionComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @link/users-hb3-client */ "./node_modules/@link/users-hb3-client/fesm5/link-users-hb3-client.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @link-ng/core-sdk */ "./node_modules/@link-ng/core-sdk/fesm5/link-ng-core-sdk.js");
/* harmony import */ var _link_ts_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @link-ts/utils */ "./node_modules/@link-ts/utils/fesm5/link-ts-utils.js");
/* harmony import */ var _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @link-ng/bootstrap-uix */ "./node_modules/@link-ng/bootstrap-uix/fesm5/link-ng-bootstrap-uix.js");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var ng_recaptcha__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ng-recaptcha */ "./node_modules/ng-recaptcha/fesm5/ng-recaptcha.js");
/* harmony import */ var _link_ts_web_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @link-ts/web-utils */ "./node_modules/@link-ts/web-utils/fesm5/link-ts-web-utils.js");
/* harmony import */ var _link_config_hb3_client__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @link/config-hb3-client */ "./node_modules/@link/config-hb3-client/fesm5/link-config-hb3-client.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var ngx_mask__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ngx-mask */ "./node_modules/ngx-mask/fesm5/ngx-mask.js");
/* harmony import */ var _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @link-ng/busyness-sdk */ "./node_modules/@link-ng/busyness-sdk/fesm5/link-ng-busyness-sdk.js");

















/**
 * @fileoverview added by tsickle
 * Generated from: lib/routes/login/login.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var LoginComponent = /** @class */ (function () {
    function LoginComponent(_authService, _modalService, _notifications, _userConfiguration, _validators, _routeService, _configService, _envService, platform, responsiveService, _deviceDetector) {
        var _this = this;
        this._authService = _authService;
        this._modalService = _modalService;
        this._notifications = _notifications;
        this._userConfiguration = _userConfiguration;
        this._validators = _validators;
        this._routeService = _routeService;
        this._configService = _configService;
        this._envService = _envService;
        this.platform = platform;
        this.responsiveService = responsiveService;
        this._deviceDetector = _deviceDetector;
        this.height = 0;
        this.showFooter = true;
        this.inputsHasFocus = false;
        this.captchaResponse = '';
        this.showModal = false;
        this.showRecomendations = false;
        this.userCredentialsForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormGroup"]({
            user: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', this._validators.required()),
            password: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [this._validators.required()]),
            rememberUser: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"](false),
            rememberName: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"](false),
            fullName: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"](''),
        });
        this.registerLoader = new _link_ts_utils__WEBPACK_IMPORTED_MODULE_5__["Loader"]();
        this.terrmControllerRegister = new _link_config_hb3_client__WEBPACK_IMPORTED_MODULE_10__["TermController"](_link_config_hb3_client__WEBPACK_IMPORTED_MODULE_10__["TermID"].TYC_HB3_CREAR_USUARIO);
        this.termControllerLogin = new _link_config_hb3_client__WEBPACK_IMPORTED_MODULE_10__["TermController"](_link_config_hb3_client__WEBPACK_IMPORTED_MODULE_10__["TermID"].TYC_HB3_LOGIN);
        this.loginLoader = new _link_ts_utils__WEBPACK_IMPORTED_MODULE_5__["Loader"]();
        this.activePanel = 'login';
        this.credentialBleached = false;
        this._destroy = new rxjs__WEBPACK_IMPORTED_MODULE_7__["Subject"]();
        this.showAlertFraud = false;
        this.showLinkSecurity = false;
        this.termsRegisterHandler = (/**
         * @return {?}
         */
        function () {
            return _this._configService.getTerms(_this.terrmControllerRegister.termID).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["map"])((/**
             * @param {?} term
             * @return {?}
             */
            function (term) {
                _this.terrmControllerRegister.markAsViewed(term);
                return term.content;
            })));
        });
        this.downloadRegisterdHandler = (/**
         * @return {?}
         */
        function () {
            return _this._configService.downloadTyC(_this.terrmControllerRegister.termID);
        });
        this.termsLoginHandler = (/**
         * @return {?}
         */
        function () {
            return _this._configService.getTerms(_this.termControllerLogin.termID).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["map"])((/**
             * @param {?} term
             * @return {?}
             */
            function (term) {
                _this.termControllerLogin.markAsViewed(term);
                return term.content;
            })));
        });
        this.downloadHandler = (/**
         * @return {?}
         */
        function () {
            return _this._configService.downloadTyC(_this.termControllerLogin.termID);
        });
    }
    Object.defineProperty(LoginComponent.prototype, "user", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.userControl) {
                return null;
            }
            return this.userControl.value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(LoginComponent.prototype, "password", {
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
    Object.defineProperty(LoginComponent.prototype, "termsAccepted", {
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
    Object.defineProperty(LoginComponent.prototype, "loginTermsAccepted", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.loginTermsControl) {
                return null;
            }
            return this.loginTermsControl.value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(LoginComponent.prototype, "confirmpassword", {
        get: /**
         * @return {?}
         */
        function () {
            if (!this.confirmPasswordControl) {
                return null;
            }
            return this.loginTermsControl.value;
        },
        enumerable: true,
        configurable: true
    });
    /**
     * @return {?}
     */
    LoginComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
        var _this = this;
        this.screenSuccessRef.leaves();
        this.siteKeys = this._envService.env.siteKeys;
        this.height = window.outerHeight;
        this.useStorageCredentilas();
        this.loginLoader.notifyTo({
            wait: (/**
             * @return {?}
             */
            function () { _this.userCredentialsForm.disable(); }),
            resume: (/**
             * @return {?}
             */
            function () { _this.userCredentialsForm.enable(); })
        });
        this.registerLoader.notifyTo({
            wait: (/**
             * @return {?}
             */
            function () { _this.registerCredentialsForm.disable(); }),
            resume: (/**
             * @return {?}
             */
            function () { _this.registerCredentialsForm.enable(); })
        });
        if (this.platform.isMobile) {
            this.platform.onResize.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(this._destroy))
                .subscribe((/**
             * @param {?} d
             * @return {?}
             */
            function (d) {
                _this.showFooter = !d.isKeyboardOpen;
            }));
        }
        //  boletea el user q quedo en el primer login con el jwt
        // if (userServices.isloggedin() && userServices.user.expiredPassword) {
        //   this._notifications.unauthorized;
        // }
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.lostFocus = /**
     * @return {?}
     */
    function () {
        this.inputsHasFocus = false;
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.hasFocus = /**
     * @return {?}
     */
    function () {
        this.inputsHasFocus = true;
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.ngAfterViewInit = /**
     * @return {?}
     */
    function () {
        var _this = this;
        this.loginTermsControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', this._validators.boolean('Debes aceptar los terminos y condiciones'));
        this._routeService.loader.load(this._configService.mustShowTerms(this.terrmControllerRegister.termID))
            .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["concatMap"])((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            _this.terrmControllerRegister.showTerms = data;
            return _this._configService.mustShowTerms(_this.termControllerLogin.termID);
        })), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["concatMap"])((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            _this.termControllerLogin.showTerms = data;
            if (_this.termControllerLogin.showTerms) {
                _this.userCredentialsForm.get('rememberUser').valueChanges
                    .subscribe((/**
                 * @param {?} newValue
                 * @return {?}
                 */
                function (newValue) {
                    if (newValue) {
                        if (!_this.userCredentialsForm.get('rememberName').value) {
                            _this.userCredentialsForm.addControl('loginTerms', _this.loginTermsControl);
                        }
                    }
                    else {
                        _this.userCredentialsForm.removeControl('loginTerms');
                    }
                }));
            }
            return _this._userConfiguration.getConfigurations();
        }))).subscribe((/**
         * @param {?} config
         * @return {?}
         */
        function (config) {
            _this.configuration = config;
            _this.showAlertFraud = _this.configuration.alertaContraEstafasLogin && _this.configuration.alertaContraEstafasLogin === 'true';
            _this.showLinkSecurity = _this.configuration.poseeLinkConsejosSeguridadLogin && _this.configuration.poseeLinkConsejosSeguridadLogin === 'true';
            /** @type {?} */
            var aliasvalidations = [];
            aliasvalidations.push(_this._validators.required());
            aliasvalidations.push(_this._validators.minLength(_this.configuration.userSize.min));
            aliasvalidations.push(_this._validators.maxLength(_this.configuration.userSize.max));
            _this.configuration.userValidations.forEach((/**
             * @param {?} validation
             * @return {?}
             */
            function (validation) {
                aliasvalidations.push(_this._validators.pattern((/** @type {?} */ (validation.regexp)), validation.description));
            }));
            /** @type {?} */
            var passwordVisiblevalidations = [];
            passwordVisiblevalidations = [_this._validators.required(),
                _this._validators.repeated(_this.configuration.passwordSize.repeated, _this.configuration.passwordSize.repeatedDescription),
                _this._validators.minLength(_this.configuration.passwordSize.min),
                _this._validators.maxLength(_this.configuration.passwordSize.max)
            ];
            /** @type {?} */
            var confirmPasswordValidations = [];
            confirmPasswordValidations = [_this._validators.required(),
                _this._validators.minLength(_this.configuration.passwordSize.min),
                _this._validators.maxLength(_this.configuration.passwordSize.max)
            ];
            /** @type {?} */
            var passwordvalidations = [];
            passwordvalidations.push(_this._validators.required());
            _this.configuration.passwordValidations.forEach((/**
             * @param {?} validation
             * @return {?}
             */
            function (validation) {
                passwordvalidations.push(_this._validators.pattern((/** @type {?} */ (validation.regexp)), validation.description));
            }));
            _this._initRegisterForms(aliasvalidations, passwordvalidations, passwordVisiblevalidations, confirmPasswordValidations);
        }));
    };
    /**
     * @private
     * @return {?}
     */
    LoginComponent.prototype._getLoginCredentials = /**
     * @private
     * @return {?}
     */
    function () {
        return this.userCredentialsForm.value;
    };
    /**
     * @private
     * @return {?}
     */
    LoginComponent.prototype._getRegisterCredentials = /**
     * @private
     * @return {?}
     */
    function () {
        return this.registerCredentialsForm.value;
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.goToLogin = /**
     * @return {?}
     */
    function () {
        this.screenSuccessRef.leaves();
        this.activePanel = 'login';
        this.registerCredentialsForm.reset();
        this.registerCredentialsForm.get('password').setValue('');
        this.registerCredentialsForm.updateValueAndValidity();
        if (this.loginInfo) {
            this.loginInfo.leaves();
        }
        if (this.registerForm) {
            this.registerForm.leaves();
        }
        if (this.registerResponsiveForm) {
            this.registerResponsiveForm.leaves();
        }
        if (this.registerResponsiveForm) {
            this.loginResponsiveInfo.leaves();
        }
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.goToRegister = /**
     * @return {?}
     */
    function () {
        this.activePanel = 'register';
        if (!this.userCredentialsForm.get('rememberName').value) {
            this.userCredentialsForm.reset();
        }
        if (this.loginForm) {
            this.loginForm.leaves();
        }
        if (this.registerInfo) {
            this.registerInfo.leaves();
        }
        if (this.loginResponsiveForm) {
            this.loginResponsiveForm.leaves();
        }
        if (this.registerResponsiveInfo) {
            this.registerResponsiveInfo.leaves();
        }
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.isLoginActive = /**
     * @return {?}
     */
    function () {
        return this.activePanel === 'login';
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.isRegisterActive = /**
     * @return {?}
     */
    function () {
        return this.activePanel === 'register';
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.doLogin = /**
     * @return {?}
     */
    function () {
        var _this = this;
        if (this.userCredentialsForm.valid) {
            Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["timer"])(250).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["take"])(1)).subscribe((/**
             * @return {?}
             */
            function () {
                /** @type {?} */
                var credentials = _this._getLoginCredentials();
                _this.loginLoader
                    .load(_this._authService.login(credentials.user, credentials.password, _this._deviceDetector.device, _this._deviceDetector.browser, _this._deviceDetector.os, _this._deviceDetector.os_version))
                    .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["catchError"])((/**
                 * @param {?} error
                 * @return {?}
                 */
                function (error) {
                    /* valido si el error es porque el usuio esta bloqueado por fraude. */
                    if (error && error.error && error.error.code === 'USR_LOCK010_CREDENTIAL_BLEACHED') {
                        error.preventErrorNotifications();
                        _this.openModalResetDashboard(true);
                        // } else if (error && error.error && error.error.code === 'error de password expirada') {
                        //   error.preventErrorNotifications();
                        //   this.openModalExpiredPassword();
                    }
                    if (error && error.error && error.error.code === 'USR_LOG_001') {
                        if (error.error.visible) {
                            error.preventErrorNotifications();
                            _this.openModalActiveSesion();
                        }
                    }
                    return Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["throwError"])(error);
                }))).subscribe((/**
                 * @param {?} response
                 * @return {?}
                 */
                function (response) {
                    if (credentials.rememberUser) {
                        localStorage.setItem("user" + _this._envService.env.fiid, credentials.user);
                        localStorage.setItem("fullName" + _this._envService.env.fiid, response.fullName);
                    }
                    _this.userCredentialsForm.get('fullName').setValue(response.fullName);
                    if (!response.migrated) {
                        localStorage.setItem("userMigra" + _this._envService.env.fiid, credentials.user);
                        _this._notifications.unmigrated();
                        return;
                    }
                    if (response.expiredPassword) {
                        _this.openModalExpiredPassword();
                        return;
                    }
                    response.activated ? _this._notifications.authorized() : _this._notifications.unactivated();
                }));
            }));
            // setTimeout(() => {
            //   const credentials = this._getLoginCredentials();
            //   this.loginLoader
            //     .load(this._authService.login(credentials.user, credentials.password, this._deviceDetector.device, this._deviceDetector.browser, this._deviceDetector.os, this._deviceDetector.os_version))
            //     .pipe(
            //       catchError((error: ErrorNotificationResponse) => {
            //         /* valido si el error es porque el usuio esta bloqueado por fraude. */
            //         if (error && error.error && error.error.code === 'USR_LOCK010_CREDENTIAL_BLEACHED') {
            //           error.preventErrorNotifications();
            //           this.openModalResetDashboard(true);
            //           // } else if (error && error.error && error.error.code === 'error de password expirada') {
            //           //   error.preventErrorNotifications();
            //           //   this.openModalExpiredPassword();
            //         }
            //         if (error && error.error && error.error.code === 'USR_LOG_001') {
            //           if (error.error.visible) {
            //             error.preventErrorNotifications();
            //             this.openModalActiveSesion();
            //           }
            //         }
            //         return throwError(error);
            //       })
            //     ).subscribe((response: LnkUser) => {
            //       if (credentials.rememberUser) {
            //         localStorage.setItem(`user${this._envService.env.fiid}`, credentials.user);
            //         localStorage.setItem(`fullName${this._envService.env.fiid}`, response.fullName);
            //       }
            //       this.userCredentialsForm.get('fullName').setValue(response.fullName);
            //       if (!response.migrated) {
            //         localStorage.setItem(`userMigra${this._envService.env.fiid}`, credentials.user);
            //         this._notifications.unmigrated();
            //         return;
            //       }
            //       if (response.expiredPassword) {
            //         this.openModalExpiredPassword();
            //         return;
            //       }
            //       response.activated ? this._notifications.authorized() : this._notifications.unactivated();
            //     });
            // }, 200);
        }
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.doRegister = /**
     * @return {?}
     */
    function () {
        if (this.platform.isMobile) {
            if (this.captchaResponse.length < 1) {
                this._notifications.error({ message: 'Debes resolver  el Captcha' });
            }
            else {
                this.registerUser(this.captchaResponse);
            }
        }
        else {
            if (this.registerCredentialsForm.valid) {
                this.captchaInvisibleRef.execute();
            }
        }
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.changeRememberUser = /**
     * @return {?}
     */
    function () {
        this.userCredentialsForm.get('user').setValue('');
        this.userCredentialsForm.get('rememberUser').setValue(false);
        this.userCredentialsForm.get('rememberName').setValue(false);
        localStorage.removeItem("user" + this._envService.env.fiid);
        localStorage.removeItem("fullName" + this._envService.env.fiid);
        localStorage.removeItem("lastConnection" + this._envService.env.fiid);
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.checkEraseUserFromStorage = /**
     * @return {?}
     */
    function () {
        if (!this.userCredentialsForm.get('rememberUser').value) {
            localStorage.removeItem("user" + this._envService.env.fiid);
        }
    };
    /**
     * @private
     * @param {?} userValidations
     * @param {?} passwordRegexValidations
     * @param {?} confirmPasswordValidations
     * @param {?} passwordVisibleValidations
     * @return {?}
     */
    LoginComponent.prototype._initRegisterForms = /**
     * @private
     * @param {?} userValidations
     * @param {?} passwordRegexValidations
     * @param {?} confirmPasswordValidations
     * @param {?} passwordVisibleValidations
     * @return {?}
     */
    function (userValidations, passwordRegexValidations, confirmPasswordValidations, passwordVisibleValidations) {
        var _this = this;
        this.userControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', userValidations);
        this.passwordControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', passwordVisibleValidations);
        this.invisibleControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', passwordRegexValidations);
        this.confirmPasswordControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', confirmPasswordValidations);
        this.termsControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"](null, [this._validators.boolean('Debes aceptar los términos y condiciones')]);
        this.registerCredentialsForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormGroup"]({
            user: this.userControl,
            password: this.passwordControl,
            terms: this.termsControl,
            invisible: this.invisibleControl,
            confirmpassword: this.confirmPasswordControl
        }, {
            validators: [this._validators.samePassword('Las contraseñas deben ser iguales')]
        });
        if (!this.terrmControllerRegister.showTerms) {
            this.registerCredentialsForm.removeControl('terms');
        }
        this.passwordControl.valueChanges.subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            _this.invisibleControl.setValue(data);
        }));
    };
    /**
     * Si hay credenciales guardadas en el storage, llena los inputs
     */
    /**
     * Si hay credenciales guardadas en el storage, llena los inputs
     * @return {?}
     */
    LoginComponent.prototype.useStorageCredentilas = /**
     * Si hay credenciales guardadas en el storage, llena los inputs
     * @return {?}
     */
    function () {
        // Borro este user que se usa solo par ala migracion
        localStorage.removeItem("userMigra" + this._envService.env.fiid);
        /** @type {?} */
        var user = localStorage.getItem("user" + this._envService.env.fiid);
        /** @type {?} */
        var fullName = localStorage.getItem("fullName" + this._envService.env.fiid);
        if (user) {
            this.userCredentialsForm.get('user').setValue(user);
            this.userCredentialsForm.get('rememberUser').setValue('checked');
        }
        if (fullName) {
            this.userCredentialsForm.get('fullName').setValue(fullName);
            this.userCredentialsForm.get('rememberName').setValue(true);
        }
    };
    /**
     * Llamada a la api luego de que el captcha se valide correctamente
     * @param captchaResponse respuesta a enviar al servidor
     */
    /**
     * Llamada a la api luego de que el captcha se valide correctamente
     * @param {?} captchaResponse respuesta a enviar al servidor
     * @return {?}
     */
    LoginComponent.prototype.onCaptchaResolved = /**
     * Llamada a la api luego de que el captcha se valide correctamente
     * @param {?} captchaResponse respuesta a enviar al servidor
     * @return {?}
     */
    function (captchaResponse) {
        if (!captchaResponse) {
            return;
        }
        this.captchaResponse = captchaResponse;
        if (!this.platform.isMobile) {
            this.registerUser(captchaResponse);
        }
    };
    /**
     * @param {?} captcha
     * @return {?}
     */
    LoginComponent.prototype.registerUser = /**
     * @param {?} captcha
     * @return {?}
     */
    function (captcha) {
        var _this = this;
        if (this.registerCredentialsForm.valid) {
            /** @type {?} */
            var credentials = this._getRegisterCredentials();
            this.registerLoader.load(this._authService.register(credentials.user, credentials.password, captcha))
                .subscribe({
                next: (/**
                 * @return {?}
                 */
                function () {
                    _this.registerCredentialsForm.get('user').setValue('');
                    _this.registerCredentialsForm.get('password').setValue('');
                    _this.screenSuccessRef.enters();
                }),
                error: (/**
                 * @param {?} err
                 * @return {?}
                 */
                function (err) {
                    _this.captchaResponse = '';
                    if (_this.captchaRef) {
                        _this.captchaRef.reset();
                    }
                    if (_this.captchaInvisibleRef) {
                        _this.captchaInvisibleRef.reset();
                    }
                    err.preventErrorNotifications();
                    if (err.status === 409) {
                        _this._notifications.error({ message: err.error.message });
                    }
                })
            });
        }
    };
    /**
     * @param {?=} credentialBleached
     * @return {?}
     */
    LoginComponent.prototype.openModalResetDashboard = /**
     * @param {?=} credentialBleached
     * @return {?}
     */
    function (credentialBleached) {
        var _this = this;
        this.showModal = true;
        this.credentialBleached = credentialBleached;
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'medium';
        opts.escapeDismiss = true;
        this.modalRef = this._modalService.open(this.modalResetDashboard, null, opts);
        /** @type {?} */
        var subscription = this.modalRef.events.subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            if (data.type === 'close') {
                _this.showModal = false;
                if (_this.userCredentialsForm.get('rememberName').value) {
                    _this.userCredentialsForm.get('password').reset();
                }
                else {
                    _this.userCredentialsForm.reset();
                }
                subscription.unsubscribe();
            }
        }));
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.openModalExpiredPassword = /**
     * @return {?}
     */
    function () {
        var _this = this;
        this.showModal = true;
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'medium';
        opts.escapeDismiss = true;
        this.modalRef = this._modalService.open(this.modalExpiredPassword, null, opts);
        /** @type {?} */
        var subscription = this.modalRef.events.subscribe((/**
         * @param {?} data
         * @return {?}
         */
        function (data) {
            if (data.type === 'close') {
                _this.showModal = false;
                if (_this.userCredentialsForm.get('rememberName')) {
                    _this.userCredentialsForm.get('password').reset();
                }
                else {
                    _this.userCredentialsForm.reset();
                }
                _this._notifications.unauthorized();
                subscription.unsubscribe();
            }
        }));
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.openModalActiveSesion = /**
     * @return {?}
     */
    function () {
        var _this = this;
        this.showModal = true;
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'medium';
        opts.escapeDismiss = true;
        this.modalRef = this._modalService.open(this.modalActiveSession, null, opts);
        /** @type {?} */
        var subscription = this.modalRef.events.subscribe((/**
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
    LoginComponent.prototype.openSugestionPasswordModal = /**
     * @return {?}
     */
    function () {
        var _this = this;
        this.showModal = true;
        /** @type {?} */
        var opts = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["ModalOptions"]();
        opts.showBackdrop = true;
        opts.size = 'medium';
        opts.escapeDismiss = true;
        this.modalRef = this._modalService.open(this.modalPasswordSugestion, null, opts);
        /** @type {?} */
        var subscription = this.modalRef.events.subscribe((/**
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
     * @param {?} event
     * @return {?}
     */
    LoginComponent.prototype.preventSpaces = /**
     * @param {?} event
     * @return {?}
     */
    function (event) {
        if (event.key === ' ') {
            event.preventDefault();
        }
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.toShowRecomendations = /**
     * @return {?}
     */
    function () {
        this.showRecomendations = !this.showRecomendations;
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.ngOnDestroy = /**
     * @return {?}
     */
    function () {
        this._destroy.next();
        this._destroy.complete();
    };
    /**
     * @return {?}
     */
    LoginComponent.prototype.goCertisur = /**
     * @return {?}
     */
    function () {
        window.open(this.configuration.urlCertificadoPrincipalLogin, '_blank');
    };
    LoginComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-login',
                    template: "<!-- EMPIEZA Desktop -->\r\n<lnk-hollow>\r\n  <lnk-ghost *ngIf=\"!responsiveService.is('xs sm')\">\r\n    <div lnkHollow lnkGhostAppearance\r\n      class=\"fh-100 fw-100 d-flex flex-column justify-content-between align-items-center lnk-bg-light position-absolute\">\r\n      <!-- header -->\r\n      <div lnkGhost lnkGhostAppearance class=\"w-100 mt-4 mb-2 d-flex justify-content-center\">\r\n        <div [style.width.px]=\"770\">\r\n          <ul class=\"pb-1 mb-0 lh-xs list-unstyled d-flex justify-content-center\">\r\n            <li class=\"pr-3 border-primary border-right d-flex align-items-center\">\r\n              <a class=\"text-size-3 text-gray-800\" href=\"assets/files/login/preguntas-frecuentes.pdf\" target=\"_blank\">\r\n                Preguntas frecuentes\r\n              </a>\r\n            </li>\r\n            <li class=\"px-3 border-primary border-right d-flex align-items-center\">\r\n              <a class=\"text-size-3 text-gray-800\" href=\"assets/files/login/info-homebanking.pdf\" target=\"_blank\">\r\n                Informaci\u00F3n del Home Banking\r\n              </a>\r\n            </li>\r\n            <li class=\"px-3 border-primary border-right d-flex align-items-center\">\r\n              <a class=\"text-size-3 text-gray-800\" href=\"assets/files/login/tyc.pdf\" target=\"_blank\">\r\n                T\u00E9rminos y condiciones\r\n              </a>\r\n            </li>\r\n            <li class=\"pl-3 d-flex align-items-center\">\r\n              <a class=\"text-size-3 text-gray-800\" href=\"assets/files/login/seguridad-sistema.pdf\" target=\"_blank\">\r\n                Seguridad del sistema\r\n              </a>\r\n            </li>\r\n          </ul>\r\n        </div>\r\n      </div>\r\n\r\n      <!-- ALERT FRAUD -->\r\n      <div id=\"alert-fraud\" lnkGhost lnkGhostAppearance>\r\n\r\n        <ng-container *ngIf=\"showAlertFraud\">\r\n          <div lnkGhost lnkGhostAppearance class=\"w-100  mb-4 d-flex justify-content-center\">\r\n            <div [style.width.px]=\"770\" class=\"login-alert\">\r\n              <div class=\"d-flex flex-row justify-content-start align-items-start alert-container \">\r\n                <div class=\"mt-2\">\r\n                  <svg-icon src=\"assets/icons/alert-login.svg\" [stretch]=\"false\" class=\"icon\">\r\n                  </svg-icon>\r\n                </div>\r\n                <div class=\"d-flex flex-column justify-content-start\">\r\n                  <p [innerHtml]=\"configuration?.leyendaAlertaEstafasLogin | safe: 'html'\"></p>\r\n\r\n                  <a *ngIf=\"showLinkSecurity\" href=\"{{configuration?.urlConsejosSeguridadLogin}}\"\r\n                    target=\"_blank\">{{configuration?.leyendaConsejosSeguridadLogin}}</a>\r\n                </div>\r\n\r\n              </div>\r\n\r\n\r\n            </div>\r\n          </div>\r\n        </ng-container>\r\n        <!-- login card -->\r\n        <lnk-ghost #loginCard=\"ghost\">\r\n          <div lnkGhostAppearance class=\"lnk-login-card card border-light shadow-sm flex-row\">\r\n            <div lnkHollow class=\"card-body p-0 d-flex overflow-hidden transitive-all-quick\">\r\n              <lnk-ghost #registerInfo=\"ghost\" in=\"slideFromLeftLogin\" out=\"slideToLeftLogin\" state=\"visible\"\r\n                (onOut)=\"loginInfo.enters(); registerForm.enters()\">\r\n                <div lnkGhostAppearance\r\n                  class=\"lnk-register-info p-3 text-white flex-grow-1 flex-shrink-1 d-flex flex-column justify-content-center align-items-center\">\r\n                  <h5 class=\"text-size-5 font-weight-bold\">\u00BFNo ten\u00E9s usuario?</h5>\r\n                  <p class=\"text-center font-weight-500 text-size-2\"\r\n                    [innerHtml]=\"configuration?.leyendaRegistrarUsuarioLogin | safe: 'html'\"></p>\r\n                  <button type=\"button\" class=\"btn btn-outline-primary border-white btn-login\" (click)=\"goToRegister()\">\r\n                    <span class=\"text-uppercase text-white align-middle text-size-2\">CRE\u00C1 TU\r\n                      USUARIO</span>\r\n                  </button>\r\n                </div>\r\n              </lnk-ghost>\r\n              <lnk-ghost #registerForm=\"ghost\" in=\"slideFromLeftLogin\" out=\"slideToLeftLogin\" state=\"out\">\r\n                <form lnkGhostAppearance\r\n                  class=\"lnk-login-content  pt-4 pb-4 mt-3 flex-grow-1 flex-shrink-1 d-flex flex-column justify-content-start\">\r\n                  <h1 class=\"text-size-8 font-weight-bold\" [innerHtml]=\"configuration?.tituloCU | safe: 'html'\">\r\n                  </h1>\r\n                  <lnk-form class=\"login-form h-100\" *ngIf=\"userControl\">\r\n                    <lnk-form-field lnkInputField label=\"Usuario\">\r\n                      <input #input (keydown.Tab)=\"tooltip.open()\" class=\"text-dark\"\r\n                        [maxlength]=\"configuration?.userSize?.max\" [formControl]=\"userControl\"\r\n                        (keydown)=\"preventSpaces($event)\">\r\n                      <lnk-field-tips *ngIf=\"configuration?.userSize?.tips\">\r\n                        <span class=\"text-size-2 text-gray-800\"\r\n                          [innerHtml]=\"configuration?.userSize?.tips | safe: 'html'\"></span>\r\n                      </lnk-field-tips>\r\n                    </lnk-form-field>\r\n                    <lnk-form-field lnkPasswordField label=\"Contrase\u00F1a\">\r\n                      <input #input [maxlength]=configuration?.passwordSize.max [formControl]=\"passwordControl\"\r\n                        type=\"password\" #tooltip=\"tooltip\" (click)=\"tooltip.open()\" (blur)=\"tooltip.close()\"\r\n                        [manualHandling]=\"true\" [tooltip]=\"activateLoginTooltip\" [position]=\"'right'\"\r\n                        [orientation]=\"'left'\" (keydown)=\"preventSpaces($event)\">\r\n                      <lnk-field-tips>\r\n                        <button style=\" border: 0px solid transparent; display: flex; background: transparent;\">\r\n                          <a tabindex=\"-1\" href=\"javascript:;\" class=\"text-size-1 text-primary mb-2\"\r\n                            (click)=\"tooltip.close();openSugestionPasswordModal()\">\r\n                            <span [innerHtml]=\"configuration?.verSugerenciasSeguridad | safe: 'html'\"></span>\r\n                          </a>\r\n                        </button>\r\n                      </lnk-field-tips>\r\n                    </lnk-form-field>\r\n                    <lnk-form-field lnkPasswordField label=\"Repetir contrase\u00F1a\">\r\n                      <input #input [maxlength]=\"configuration?.passwordSize.max\" [formControl]=\"confirmPasswordControl\"\r\n                        type=\"password\" (keydown)=\"preventSpaces($event)\">\r\n                    </lnk-form-field>\r\n                    <lnk-form-field lnkTermsField [formControl]=\"termsControl\"\r\n                      *ngIf=\"terrmControllerRegister?.showTerms && (userControl.valid && passwordControl.valid &&  confirmPasswordControl.valid && invisibleControl.valid)\"\r\n                      [termsHandler]=\"termsRegisterHandler\" [downloadHandler]=\"downloadRegisterdHandler\">\r\n                    </lnk-form-field>\r\n                    <lnk-form-field lnkTemplateField>\r\n                      <div class=\"d-flex flex-row justify-content-end mt-2 algin-self-end mt-auto\">\r\n                        <button\r\n                          (click)=\"registerCredentialsForm?.valid && passwordControl.value === confirmPasswordControl.value && doRegister()\"\r\n                          type=\"submit\" *ngIf=\"registerCredentialsForm\" class=\"btn btn-primary btn-login\"\r\n                          [ngClass]=\"{' text-white bg-gray-800 lnk-disabled': registerCredentialsForm?.invalid || registerLoader.isLoading(), 'btn-primary gradient-90': !(registerCredentialsForm?.invalid || registerLoader.isLoading())}\">\r\n                          <span class=\"align-middle text-size-2\">CREAR USUARIO</span>\r\n                        </button>\r\n                      </div>\r\n                    </lnk-form-field>\r\n                  </lnk-form>\r\n                </form>\r\n              </lnk-ghost>\r\n            </div>\r\n            <div lnkHollow class=\"card-body p-0 d-flex overflow-hidden transitive-all-quick\">\r\n              <!-- [ngClass]=\"{'lnk-login-info': isRegisterActive(), 'lnk-login-content': isLoginActive()}\"-->\r\n              <lnk-ghost #loginInfo=\"ghost\" in=\"slideFromRightLogin\" out=\"slideToRightLogin\"\r\n                (onOut)=\"registerInfo.enters(); loginForm.enters();\" state=\"out\">\r\n                <div lnkGhostAppearance\r\n                  class=\"lnk-login-info text-white p-3 flex-grow-1 flex-shrink-1 d-flex flex-column justify-content-center align-items-center\">\r\n                  <h5 class=\"text-size-5 font-weight-bold\">\u00BFYa ten\u00E9s usuario?</h5>\r\n                  <p class=\"text-center font-weight-500 text-size-2\">\r\n                    Para acceder a tu Home Banking\r\n                    ingres\u00E1 <br> tu usuario y contrase\u00F1a\r\n                  </p>\r\n                  <button class=\"btn btn-outline-primary border-white btn-login\" (click)=\"goToLogin()\">\r\n                    <span class=\"text-white align-middle text-size-2\">INGRESAR</span>\r\n                  </button>\r\n                </div>\r\n              </lnk-ghost>\r\n              <lnk-ghost #loginForm=\"ghost\" in=\"slideFromRightLogin\" out=\"slideToRightLogin\" state=\"visible\">\r\n                <form lnkGhostAppearance [formGroup]=\"userCredentialsForm\"\r\n                  class=\"lnk-login-content py-4 flex-grow-1 flex-shrink-1 d-flex flex-column justify-content-center\">\r\n                  <img [src]=\"'/assets/images/bank_logo.png' | safe: 'url'\" class=\"lnk-logo-entidad\">\r\n\r\n                  <h1 class=\"font-weight-normal text-size-5 mt-3 mb-4\" *ngIf=\"!userCredentialsForm?.value?.rememberName\"\r\n                    [innerHtml]=\"configuration?.tituloPantallaPrincipalLogin | safe: 'html'\"></h1>\r\n                  <h1 class=\"font-weight-normal text-size-5 mt-3 mb-4\" *ngIf=\"userCredentialsForm.value.rememberName\">\r\n                    <span>Hola </span>\r\n                    <b>\r\n                      {{(userCredentialsForm.value.fullName === 'null') ?\r\n                      userCredentialsForm.value.user :\r\n                      userCredentialsForm.value.fullName.split(' ')[0] }}\r\n                    </b>\r\n                  </h1>\r\n                  <div class=\"form-group mb-0\" *ngIf=\"!userCredentialsForm?.value?.rememberName\">\r\n                    <label class=\"text-size-3 font-weight-bold ml-3\">Usuario</label>\r\n                    <input type=\"text\" aria-label=\"Ingres\u00E1 tu usuario\"\r\n                      class=\"form-control pl-3 text-size-2 text-dark lnk-box-shadow\" [style.borderRadius.px]=\"6\"\r\n                      formControlName=\"user\"\r\n                      [ngClass]=\"{'border-danger': !userCredentialsForm?.controls?.user?.pristine && userCredentialsForm?.controls?.user?.errors}\">\r\n                    <div class=\"d-flex flex-row justify-content-between\">\r\n                      <div>\r\n                        <div class=\"invalid-feedback d-inline-block m-0 p-0 pl-3\">\r\n                          <ng-container *ngIf=\"!userCredentialsForm?.controls?.user.pristine\">\r\n                            {{userCredentialsForm?.controls?.user?.errors?.description}}\r\n                          </ng-container>\r\n                        </div>\r\n                      </div>\r\n                      <div\r\n                        class=\"lnk-cursor-pointer custom-control custom-checkbox d-flex justify-content-end text-white\">\r\n                        <input type=\"checkbox\" class=\"lnk-cursor-pointer custom-control-input\" id=\"rememberChk\"\r\n                          formControlName=\"rememberUser\" (change)=\"checkEraseUserFromStorage()\">\r\n                        <label class=\"lnk-cursor-pointer custom-control-label text-gray-800 text-size-2 text-label pt-1\"\r\n                          for=\"rememberChk\">\r\n                          Recordar usuario\r\n                        </label>\r\n                      </div>\r\n                    </div>\r\n                  </div>\r\n                  <div class=\"form-group m-0\">\r\n                    <label class=\" text-size-3 font-weight-bold ml-3\">\r\n                      Contrase\u00F1a\r\n                    </label>\r\n                    <lnk-password-field #passField formControlName=\"password\" [showStrongCheck]=\"false\">\r\n                    </lnk-password-field>\r\n                  </div>\r\n                  <div class=\"d-flex flex-column justify-content-between align-items-center\">\r\n\r\n                    <div class=\"d-flex align-items-end\" *ngIf=\"!userCredentialsForm?.value?.rememberName\">\r\n                      <!-- <a href=\"javascript:;\" class=\"text-size-1 text-muted\">TECLADO VIRTUAL</a> -->\r\n                    </div>\r\n                    <lnk-form class=\"login-form h-100\">\r\n                      <lnk-form-field lnkTermsField [formControl]=\"loginTermsControl\" [termsHandler]=\"termsLoginHandler\"\r\n                        [downloadHandler]=\"downloadHandler\"\r\n                        *ngIf=\"userCredentialsForm.get('rememberUser').value && termControllerLogin?.showTerms && !userCredentialsForm?.get('rememberName').value\">\r\n                      </lnk-form-field>\r\n                    </lnk-form>\r\n                    <button (click)=\"userCredentialsForm.valid && doLogin()\" type=\"submit\"\r\n                      class=\"w-100 btn btn-primary text-white btn-ingresar\"\r\n                      [ngClass]=\"{'bg-gray-800 lnk-disabled': userCredentialsForm.invalid || loginLoader.isLoading(), 'btn-primary gradient-90': !(userCredentialsForm.invalid || loginLoader.isLoading())}\">\r\n                      <span class=\"align-middle text-size-2\">INGRESAR</span>\r\n                    </button>\r\n                    <div *ngIf=\"userCredentialsForm.value.rememberName\" class=\"mt-4\">\r\n                      <a href=\"javascript:void(0)\" class=\"font-weight-normal text-primary text-size-2\"\r\n                        (click)=\"changeRememberUser()\">\r\n                        \u00BFNo sos {{(userCredentialsForm.value.fullName === 'null') ?\r\n                        userCredentialsForm.value.user :\r\n                        userCredentialsForm.value.fullName.split(' ')[0] }}?\r\n                      </a>\r\n                    </div>\r\n                  </div>\r\n                  <div class=\"mt-4 text-center\" style=\"line-height: 16px;\">\r\n                    <a href=\"javascript:;\" (click)=\"openModalResetDashboard()\" class=\"text-size-3 text-primary\"\r\n                      [innerHtml]=\"configuration?.leyendaRecuUserPassPrincipalLogin | safe: 'html'\">\r\n                    </a>\r\n                  </div>\r\n                  <div class=\"d-flex w-100 mt-5 align-items-start\" *ngIf=\"userCredentialsForm.value.rememberName\">\r\n                    <!-- <a href=\"javascript:;\" class=\"text-size-1 text-muted\">TECLADO VIRTUAL</a> -->\r\n                  </div>\r\n                </form>\r\n              </lnk-ghost>\r\n            </div>\r\n          </div>\r\n        </lnk-ghost>\r\n\r\n      </div>\r\n      <!-- footer -->\r\n      <div lnkGhost lnkGhostAppearance class=\"w-100 mb-2 mt-2 d-flex justify-content-center\">\r\n        <div class=\"d-flex\" [style.width.px]=\"770\">\r\n          <img class=\"mx-3 text-dark lnk-cursor-pointer\" (click)=\"goCertisur()\"\r\n            [src]=\"'assets/images/certisur_logo.png' | safe: 'url'\" alt=\"certisur_logo\" width=\"47\" height=\"30\">\r\n          <div class=\"border-right border-left\" [style.height.px]=\"32\"></div>\r\n          <img class=\"mx-3 text-dark\" [src]=\"'assets/images/link_logo.png' | safe: 'url'\" alt=\"link_logo\" width=\"30\"\r\n            height=\"30\">\r\n          <p class=\"text-size-1 text-gray-800 text-wrap\">\r\n            <b>IMPORTANTE.</b> Record\u00E1 que esta entidad no env\u00EDa correos electr\u00F3nicos ni realiza llamados\r\n            telef\u00F3nicos para solicitar cambio o<br> confirmaci\u00F3n de datos personales (n\u00FAmero de cuenta, nombre\r\n            de usuario, clave de acceso). Red Link S.A. en ningun caso se<br> comunicar\u00E1 con vos requiri\u00E9ndote este\r\n            tipo de\r\n            informaci\u00F3n.\r\n          </p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </lnk-ghost>\r\n\r\n  <!-- EMPIEZA RESPONSIVE -->\r\n  <lnk-ghost *ngIf=\"responsiveService.is('xs sm')\">\r\n    <div lnkGhostAppearance\r\n      [ngClass]=\"{'d-flex justify-content-center align-items-center': !responsiveService.is('xs')}\"\r\n      class=\"fh-100 fw-100 position-absolute\" [style.height.px]=\"0\">\r\n      <div class=\"h-100 w-100 position-absolute\">\r\n        <div class=\"login w-100 transitive-all\" lnkHollow\r\n          [ngClass]=\"{'h-80' : isLoginActive(), 'h-10 bg-primary gradient-90': isRegisterActive()}\">\r\n          <lnk-ghost #loginResponsiveInfo=\"ghost\" in=\"fromTop\" out=\"toBottom\" state=\"out\"\r\n            (onOut)=\"registerResponsiveInfo.enters(); loginResponsiveForm.enters()\">\r\n            <div class=\"w-100 h-100 px-5\" lnkGhostAppearance>\r\n              <div class=\"w-100 d-flex flex-colum justify-content-between align-items-center\"\r\n                style=\"height: 100%; border-bottom-left-radius: 25px;\"\r\n                [ngStyle]=\"{'visibility': showFooter ? 'visible' : 'hidden' }\">\r\n                <a (click)=\"goToLogin()\" class=\"text-size-1 text-white\" href=\"javascript:;\">\r\n                  <svg-icon src=\"assets/icons/chevron-left.svg\" class=\"text-white\"\r\n                    [svgStyle]=\"{'width.px': 18, 'height.px': 18}\" [stretch]=\"false\">\r\n                  </svg-icon>\r\n                </a>\r\n                <img [src]=\"'assets/images/bank_logo_white.png' | safe: 'url'\" class=\"lnk-logo-entidad\">\r\n              </div>\r\n            </div>\r\n          </lnk-ghost>\r\n          <lnk-ghost #loginResponsiveForm=\"ghost\" in=\"fromTop\" out=\"toTop\"\r\n            (onOut)=\"loginResponsiveInfo.enters(); registerResponsiveForm.enters()\">\r\n            <div class=\"w-100 h-100\" lnkGhostAppearance>\r\n              <div class=\"fh-30 w-100 pt-5 px-5\" [ngStyle]=\"{'visibility': showFooter ? 'visible' : 'hidden' }\">\r\n                <img [src]=\"'assets/images/bank_logo.png' | safe: 'url'\" class=\"lnk-logo-entidad\">\r\n                <h3 class=\"font-weight-normal mb-4 lnk-text-wrap\"\r\n                  [innerHtml]=\"configuration?.tituloPantallaPrincipalLogin | safe: 'html'\">\r\n                </h3>\r\n              </div>\r\n              <div class=\"fh-70 w-100 d-flex align-items-center justify-content-center\">\r\n                <div class=\"w-100 px-5\">\r\n                  <form [formGroup]=\"userCredentialsForm\">\r\n                    <div class=\"form-group\">\r\n                      <input type=\"text\" class=\"form-control pl-3 text-dark text-size-2 lnk-box-shadow\"\r\n                        [style.borderRadius.px]=\"6\" placeholder=\"Usuario\" formControlName=\"user\"\r\n                        (keydown)=\"preventSpaces($event)\">\r\n                      <div class=\"text-empty text-size-2\">\r\n                        <div class=\"custom-control custom-checkbox d-flex justify-content-end pt-2\">\r\n                          <input type=\"checkbox\" class=\"custom-control-input\" id=\"customCheck2\" tabindex=\"-1\"\r\n                            formControlName=\"rememberUser\" (change)=\"checkEraseUserFromStorage()\">\r\n                          <label class=\"custom-control-label text-size-2 text-label pt-1\" for=\"customCheck2\">Recordar\r\n                            usuario</label>\r\n                        </div>\r\n                      </div>\r\n                    </div>\r\n                    <div class=\"form-group\">\r\n                      <lnk-password-field formControlName=\"password\" [maxLength]=\"100\" [minLength]=\"100\"\r\n                        [showStrongCheck]=\"false\">\r\n                      </lnk-password-field>\r\n                    </div>\r\n                    <lnk-form class=\"login-form h-100\">\r\n                      <lnk-form-field lnkTermsField [formControl]=\"loginTermsControl\" [termsHandler]=\"termsLoginHandler\"\r\n                        [downloadHandler]=\"downloadHandler\"\r\n                        *ngIf=\"userCredentialsForm.get('rememberUser').value && termControllerLogin?.showTerms && !userCredentialsForm?.get('rememberName').value\">\r\n                      </lnk-form-field>\r\n                    </lnk-form>\r\n                    <div class=\"mt-2 pb-4 w-100 d-flex flex-row justify-content-center \">\r\n                      <a href=\"javascript:;\" (click)=\"openModalResetDashboard()\" class=\"text-size-2 text-primary\"\r\n                        style=\"line-height: 16px;\"\r\n                        [innerHtml]=\"configuration?.leyendaRecuUserPassPrincipalLogin | safe: 'html'\">\r\n                      </a>\r\n                    </div>\r\n                    <div class=\"d-flex flex-row\">\r\n                      <button (click)=\"userCredentialsForm.valid && doLogin()\" type=\"submit\"\r\n                        [ngClass]=\"{'btn-primary bg-gray-500 lnk-pointer-none': userCredentialsForm.invalid || loginLoader.isLoading(), 'btn-primary gradient-90': !(userCredentialsForm.invalid || loginLoader.isLoading())}\"\r\n                        class=\"btn btn-block text-white text-uppercase\">\r\n                        <span class=\"text-size-3\">Ingres\u00E1</span>\r\n                      </button>\r\n                    </div>\r\n                  </form>\r\n                </div>\r\n              </div>\r\n            </div>\r\n          </lnk-ghost>\r\n        </div>\r\n        <div class=\"w-100 registro transitive-all\" lnkHollow\r\n          [ngClass]=\"{'h-20 bg-primary gradient-90': isLoginActive() && showFooter, 'h-90': isRegisterActive(),'bg-translucent ': isLoginActive() && showFooter }\">\r\n          <lnk-ghost #registerResponsiveInfo=\"ghost\" in=\"fromBottom\" out=\"toTop\">\r\n            <div class=\"w-100 h-100\" lnkGhostAppearance>\r\n              <div class=\"h-100 rounded-top d-flex flex-column justify-content-center align-items-center text-center\"\r\n                [ngStyle]=\"{'visibility': showFooter ? 'visible' : 'hidden' }\">\r\n                <h5 class=\"text-white text-size-6 m-0 font-weight-bold\">\u00BFNo ten\u00E9s usuario?</h5>\r\n                <p class=\"text-white text-size-2\"\r\n                  [innerHtml]=\"configuration?.leyendaRegistrarUsuarioLogin | safe: 'html'\"></p>\r\n                <button class=\"btn btn-sm btn-outline-light bg-translucent text-white text-uppercase\"\r\n                  (click)=\"goToRegister()\" [ngClass]=\"{'bg-translucent ': isLoginActive() && !showFooter }\"><span\r\n                    class=\"align-middle text-size-1 py-4\">CREAR USUARIO</span></button>\r\n              </div>\r\n            </div>\r\n          </lnk-ghost>\r\n          <lnk-ghost #registerResponsiveForm=\"ghost\" in=\"fromBottom\" out=\"toBottom\" state=\"out\">\r\n            <div lnkGhostAppearance class=\"w-100 h-100\">\r\n              <div class=\"fh-20 w-100 p-5\" [ngStyle]=\"{'visibility': showFooter ? 'visible' : 'hidden' }\">\r\n                <h1 class=\"text-size-8 font-weight-bold mb-0\">\r\n                  {{configuration?.tituloCU}}\r\n                </h1>\r\n                <p class=\"text-size-3\" [innerHtml]=\"configuration?.subtituloCU | safe: 'html'\"\r\n                  [ngStyle]=\"{'visibility': !inputsHasFocus ? 'visible' : 'hidden' }\"></p>\r\n              </div>\r\n              <div class=\"fh-70 w-100 d-flex flex-column  justify-content-center align-items-start\">\r\n                <div class=\"w-100 px-4 h-100\">\r\n                  <lnk-form class=\"login-form h-100\" *ngIf=\"userControl\">\r\n                    <lnk-form-field lnkInputField label=\"Usuario\">\r\n                      <input #input class=\"text-dark\" [maxlength]=\"configuration?.userSize?.max\"\r\n                        [formControl]=\"userControl\">\r\n                      <lnk-field-tips>\r\n                        <span [innerHtml]=\"configuration?.userSize?.tips | safe: 'html'\"></span>\r\n                      </lnk-field-tips>\r\n                    </lnk-form-field>\r\n                    <lnk-form-field lnkPasswordField label=\"Contrase\u00F1a\" #passwordField>\r\n                      <input #input [maxlength]=configuration?.passwordSize.max [formControl]=\"passwordControl\"\r\n                        type=\"password\" #tooltip=\"tooltip\" (focus)=\"tooltip.open()\" (blur)=\"tooltip.close()\"\r\n                        [manualHandling]=\"true\" [tooltip]=\"activateLoginTooltip\" [position]=\"'bottom'\"\r\n                        [orientation]=\"'left'\" (keydown)=\"preventSpaces($event)\">\r\n                      <!-- <input #input [maxlength]=\"configuration?.userSize?.max\" [formControl]=\"passwordControl\"\r\n                        type=\"password\" (keydown)=\"preventSpaces($event)\" (focusout)=\"lostFocus()\"\r\n                        (focusin)=\"hasFocus()\">\r\n                      <lnk-field-tips *ngIf=\"configuration?.passwordValidations.length\">\r\n                        <p class=\"mb-0 text-size-1 text-gray-800 font-weight-bold\">Tu contrase\u00F1a debe contener</p>\r\n                        <p class=\"mb-0 text-size-1 d-flex align-items-center lh-md\"\r\n                          *ngFor=\"let validation of configuration?.passwordValidations\"\r\n                          [ngClass]=\"validation?.regexp.test(password) ? 'text-regex' : 'text-gray-800'\">\r\n                          <svg-icon class=\"d-flex align-items-center\"\r\n                            src=\"assets/icons/{{validation?.regexp.test(password) ? 'check-xs.svg' : 'cross-alt.svg'}}\"\r\n                            [svgStyle]=\"{ 'width.px': 9, 'height.px': 9 }\" [svgStyle]=\"false\"></svg-icon>\r\n                          <span class=\"ml-1\">{{validation.description}}</span>\r\n                        </p>\r\n                      </lnk-field-tips> -->\r\n                    </lnk-form-field>\r\n                    <lnk-form-field lnkPasswordField label=\"Repetir contrase\u00F1a\">\r\n                      <input #input [maxlength]=\"configuration?.passwordSize.max\" [formControl]=\"confirmPasswordControl\"\r\n                        type=\"password\" (keydown)=\"preventSpaces($event)\">\r\n                    </lnk-form-field>\r\n                    <lnk-form-field lnkTermsField [formControl]=\"termsControl\" [hideError]=\"true\"\r\n                      *ngIf=\"terrmControllerRegister?.showTerms && (userControl.valid && passwordControl.valid && passwordControl.valid && invisibleControl.valid)\"\r\n                      [termsHandler]=\"termsRegisterHandler\" [downloadHandler]=\"downloadRegisterdHandler\">\r\n                    </lnk-form-field>\r\n                  </lnk-form>\r\n                </div>\r\n                <div class=\"d-flex flex-column w-100 mt-auto px-4\">\r\n                  <div class=\"w-100 d-flex justify-content-center\">\r\n                    <re-captcha #captchaRef=\"reCaptcha\" (resolved)=\"onCaptchaResolved($event)\"\r\n                      [siteKey]=\"siteKeys?.responsive\">\r\n                    </re-captcha>\r\n                  </div>\r\n                  <button (click)=\"registerCredentialsForm?.valid && doRegister()\" type=\"submit\"\r\n                    class=\"btn btn-block text-white text-uppercase mt-2\"\r\n                    [ngClass]=\"{'btn-primary bg-gray-500 lnk-pointer-none': registerCredentialsForm?.invalid || registerLoader.isLoading(), 'btn-primary gradient-90': !(registerCredentialsForm?.invalid || registerLoader.isLoading())}\">\r\n                    <span class=\"text-size-3\">Crear</span>\r\n                  </button>\r\n                </div>\r\n              </div>\r\n            </div>\r\n          </lnk-ghost>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </lnk-ghost>\r\n</lnk-hollow>\r\n\r\n<re-captcha *ngIf=\"activePanel === 'register' && !platform.isMobile\" #captchaInvisibleRef=\"reCaptcha\"\r\n  (resolved)=\"onCaptchaResolved($event)\" size=\"invisible\" [siteKey]=\"siteKeys?.normal\"></re-captcha>\r\n<!-- TERMINA RESPONSIVE -->\r\n\r\n<lnk-hollow>\r\n  <div lnkGhost lnkGhostAppearance #screenSuccessRef in=\"fadeIn\" out=\"fadeOut\">\r\n    <ng-container>\r\n      <div class=\"fh-100 fw-100 lnk-layer d-flex justify-content-center align-items-center position-absolute bg-white\">\r\n        <lnk-stepper [showStatus]=\"true\">\r\n          <lnk-step [showBackground]=\"true\" [showCancel]=\"false\" [showStatus]=\"false\">\r\n            <lnk-form class=\"success\">\r\n              <lnk-form-field lnkTemplateField>\r\n                <div class=\"d-flex flex-column align-items-center justify-content-center text-white success mt-4\">\r\n                  <svg-icon class=\"icon-success mb-2\" src=\"assets/icons/check.svg\"></svg-icon>\r\n                  <span class=\"text-size-5 text-center font-weight-bold mb-4\"\r\n                    [innerHtml]=\"configuration?.leyendaExitoUnoCU | safe: 'html'\"></span>\r\n                  <span class=\"text-size-2 text-center mb-4\"\r\n                    [innerHtml]=\"configuration?.leyendaExitoDosCU | safe: 'html'\"></span>\r\n                </div>\r\n              </lnk-form-field>\r\n              <lnk-form-field lnkTemplateField>\r\n                <div class=\"d-flex justify-content-center text-white mt-3 mb-5\">\r\n                  <button class=\"btn btn-outline-white hover-text-white text-size-1 py-2 px-3 text-uppercase\"\r\n                    (click)=\"goToLogin()\">INICIAR SESI\u00D3N</button>\r\n                </div>\r\n              </lnk-form-field>\r\n            </lnk-form>\r\n          </lnk-step>\r\n        </lnk-stepper>\r\n      </div>\r\n    </ng-container>\r\n  </div>\r\n</lnk-hollow>\r\n\r\n<!-- modal para blanqueo de usuario y contrase\u00F1a -->\r\n<ng-template #modalResetDashboard>\r\n  <lnk-reset-dashboard *ngIf=\"showModal\" [credentialBleached]=\"credentialBleached\" [userConfig]=\"configuration\">\r\n  </lnk-reset-dashboard>\r\n</ng-template>\r\n\r\n<!-- modal para contrase\u00F1a expirada -->\r\n<ng-template #modalExpiredPassword>\r\n  <lnk-expired-password *ngIf=\"showModal\" [configuration]=\"configuration\">\r\n  </lnk-expired-password>\r\n</ng-template>\r\n\r\n<!-- modal Error session activa -->\r\n<ng-template #modalActiveSession>\r\n  <lnk-active-session *ngIf=\"showModal\" [configuration]=\"configuration\">\r\n  </lnk-active-session>\r\n</ng-template>\r\n\r\n\r\n<!-- modal para sugerencia de contrase\u00F1a -->\r\n<ng-template #modalPasswordSugestion>\r\n  <lnk-sugestion-password *ngIf=\"showModal\" [userConfig]=\"configuration\">\r\n  </lnk-sugestion-password>\r\n</ng-template>\r\n\r\n<!-- Tooltip para regex  -->\r\n<ng-template #activateLoginTooltip>\r\n  <div class=\"bg-white rounded p-3 position-relative lnk-box-shadow\" [style.right.px]=\"-12\" [tooltipArrow]=\"'left'\"\r\n    [config]=\"{ style: 'white', size: 'xs' }\">\r\n    <p class=\"mb-0 text-size-1 text-gray-800 font-weight-bold\">Tu contrase\u00F1a debe contener</p>\r\n    <p class=\"mb-0 text-size-1 d-flex align-items-center lh-md\"\r\n      *ngFor=\"let validation of configuration?.passwordValidations\"\r\n      [ngClass]=\"validation?.regexp.test(password) ? 'text-regex' : 'text-gray-800'\">\r\n      <svg-icon class=\"d-flex align-items-center\"\r\n        src=\"assets/icons/{{validation?.regexp.test(password) ? 'check-xs.svg' : 'cross-alt.svg'}}\"\r\n        [svgStyle]=\"{ 'width.px': 9, 'height.px': 9 }\" [svgStyle]=\"false\"></svg-icon>\r\n      <span class=\"pl-1\">{{validation.description}}</span>\r\n    </p>\r\n  </div>\r\n\r\n\r\n  <!-- <div class=\"mt-3\" lnkHollow>\r\n    <div lnkGhost lnkGhostAppearance class=\"d-flex flex-column\" flexible=\"height\" *ngIf=\"showRecomendations\">\r\n      <span class=\"text-size-2 pb-2\">Te\r\n        sugerimos no\r\n        utilizar:</span>\r\n      <span class=\"text-size-2\">\r\n        - Una secuencia de n\u00FAmeros asociados a un dato personal p\u00FAblico.<br>\r\n        - Serie de caracteres o n\u00FAmeros iguales.<br>\r\n        - Incremento o decremento de n\u00FAmeros consecutivos.<br>\r\n        - Fechas de significaci\u00F3n hist\u00F3rica.<br><br>\r\n      </span>\r\n      <a href=\"javascript:;\" class=\"text-size-2 mb-3\" (click)=\"toShowRecomendations()\">\r\n        <span>Ocultar sugerencias de seguridad</span>\r\n      </a>\r\n    </div>\r\n  </div> -->\r\n</ng-template>"
                }] }
    ];
    /** @nocollapse */
    LoginComponent.ctorParameters = function () { return [
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_2__["AuthService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkBaseModalService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkNotificationService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_2__["UserConfigurationsService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkValidatorsService"] },
        { type: _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_6__["LnkRouteService"] },
        { type: _link_config_hb3_client__WEBPACK_IMPORTED_MODULE_10__["GeneralConfigService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkEnvironmentService"] },
        { type: _link_ts_web_utils__WEBPACK_IMPORTED_MODULE_9__["PlatformService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["ResponsiveService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["DeviceDetectorService"] }
    ]; };
    LoginComponent.propDecorators = {
        hellos: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChildren"], args: [_link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_6__["LnkFormFieldDirective"],] }],
        modalResetDashboard: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['modalResetDashboard', { static: false },] }],
        modalExpiredPassword: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['modalExpiredPassword', { static: false },] }],
        modalActiveSession: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['modalActiveSession', { static: false },] }],
        modalPasswordSugestion: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['modalPasswordSugestion', { static: false },] }],
        loginCard: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['loginCard', { static: false, read: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["GhostDirective"] },] }],
        loginForm: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['loginForm', { static: false, read: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["GhostDirective"] },] }],
        loginInfo: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['loginInfo', { static: false, read: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["GhostDirective"] },] }],
        footer: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['footer', { static: false, read: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["GhostDirective"] },] }],
        registerForm: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['registerForm', { static: false, read: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["GhostDirective"] },] }],
        registerInfo: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['registerInfo', { static: false, read: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["GhostDirective"] },] }],
        registerResponsiveForm: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['registerResponsiveForm', { static: false },] }],
        registerResponsiveInfo: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['registerResponsiveInfo', { static: false },] }],
        loginResponsiveForm: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['loginResponsiveForm', { static: false },] }],
        loginResponsiveInfo: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['loginResponsiveInfo', { static: false },] }],
        temrsElement: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['check', { static: false },] }],
        screenSuccessRef: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['screenSuccessRef', { static: true, read: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["GhostDirective"] },] }],
        captchaRef: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['captchaRef', { static: false },] }],
        captchaInvisibleRef: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['captchaInvisibleRef', { static: false },] }],
        passwordField: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['passwordField', { static: false, read: _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_6__["PasswordFieldComponent"] },] }]
    };
    return LoginComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/reset-dashboard/reset-password/reset-password.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var ResetPasswordComponent = /** @class */ (function () {
    function ResetPasswordComponent(platform, formBuilder, _lnkValidators, _userResetPassService, _notificationService, _modalService, responsiveService, _environmentService) {
        var _this = this;
        this.platform = platform;
        this.formBuilder = formBuilder;
        this._lnkValidators = _lnkValidators;
        this._userResetPassService = _userResetPassService;
        this._notificationService = _notificationService;
        this._modalService = _modalService;
        this.responsiveService = responsiveService;
        this._environmentService = _environmentService;
        this.questions = [];
        this.cardSvgIcon = '';
        this.loader = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["Loader"]();
        this.disableResendCode = false;
        this.showResendCode = false;
        this._unsubscriber = new rxjs__WEBPACK_IMPORTED_MODULE_7__["Subject"]();
        this.blockMessage = '';
        this.showRecomendations = false;
        /**
         * Codigos de error que hacen bloqueante la funcionalidad.
         */
        this.CODE_ERRORS_BLOCKERS = [
            /** Sale en el endpoint de validación de preguntas. */
            'USR_BLP003_ERROR_MAXIMO_INTENTOS_RESET_PASSWORD',
            /** Sale en el endpoint de validación de CUIL. */
            'USR_BLP004_ERROR_MAXIMO_INTENTOS_RESET_PASSWORD_TIME',
            /** Sale en el endpoint de validación de token. */
            'USR_BLP005_ERROR_MAXIMO_INTENTOS_TOKEN',
            /** Sale en el endpoint de consultar preguntas. */
            'USR_BLP009_QUESTION_TD_ERROR',
        ];
        /**
         * paso 1
         */
        this.cuilCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [
            this._lnkValidators.required(),
            this._lnkValidators.minLength(10),
            this._lnkValidators.maxLength(11),
            this._lnkValidators.numeric()
        ]);
        this.captchaCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('');
        /**
         * paso 2
         */
        this.pinCodeCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [this._lnkValidators.required()]);
        /**
         * paso 3
         */
        this.docCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [this._lnkValidators.required()]);
        this.docSplited = [];
        this.timeDepCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [this._lnkValidators.required()]);
        this.loanCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [this._lnkValidators.required()]);
        this.chkNoCreditCard = false;
        this.creditCardCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [this._lnkValidators.required()]);
        this.creditCardSplited = [];
        this.debitCardCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [this._lnkValidators.required()]);
        this.debitCardSplited = [];
        this.celularCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [this._lnkValidators.required()]);
        this.celularOpts = [];
        this.passCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', []);
        this.confirmPassCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [this._lnkValidators.required()]);
        /**
         * Handler de paso 1
         */
        this.doClearPassword = (/**
         * @return {?}
         */
        function () {
            if (!_this.tokenCaptcha) {
                _this._notificationService.error({ message: 'Debes resolver el Captcha' });
                return Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["throwError"])(null);
            }
            else {
                return _this.resetPasswordRequest();
            }
        });
        this.resetPasswordRequest = (/**
         * @return {?}
         */
        function () {
            /** @type {?} */
            var cuil = _this.cuilCtrl.value.length === 10 ?
                _this.cuilCtrl.value.substring(0, 2) + '0' + _this.cuilCtrl.value.substring(2, 11) :
                _this.cuilCtrl.value;
            return _this.loader.load(_this._userResetPassService.requestResetPassword(cuil, _this.tokenCaptcha))
                .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["tap"])((/**
             * @param {?} data
             * @return {?}
             */
            function (data) {
                _this.userInfo = data;
                _this.stepper.goTo(1);
                throw new Error("lnk-controled");
            })), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["catchError"])((/**
             * @param {?} error
             * @return {?}
             */
            function (error) {
                _this.platform.isMobile ? _this.captchaResponsive.reset() : _this.captcha.reset();
                _this.tokenCaptcha = undefined;
                if (error && error.error && _this.CODE_ERRORS_BLOCKERS.indexOf(error.error.code) !== -1) {
                    _this.blockMessage = error.error.message;
                    error.preventErrorNotifications();
                }
                return Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["throwError"])(error);
            })));
        });
        /**
         * Handler de paso 2.
         */
        this.validateTokenAndGetQuestions = (/**
         * @return {?}
         */
        function () {
            /** @type {?} */
            var $mergeObs = _this._userResetPassService.validateResetPasswordToken(_this.pinCodeCtrl.value, _this.userInfo.id.toString()).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["mergeMap"])((/**
             * @return {?}
             */
            function () {
                return _this._userResetPassService.requestQuestions(_this.userInfo.id.toString())
                    .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["tap"])((/**
                 * @param {?} data
                 * @return {?}
                 */
                function (data) {
                    _this.questions = data;
                    /** @type {?} */
                    var creditQuestion3 = _this.getQuestion('CREDITO3');
                    if (creditQuestion3) {
                        _this._splitCreditCardValue(creditQuestion3);
                        _this.creditCardCtrl.valueChanges.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(_this._unsubscriber))
                            .subscribe((/**
                         * @param {?} _
                         * @return {?}
                         */
                        function (_) { return _this._splitCreditCardValue(creditQuestion3); }));
                    }
                    /** @type {?} */
                    var creditQuestion4 = _this.getQuestion('CREDITO4');
                    if (creditQuestion4) {
                        _this._splitCreditCardValue(creditQuestion4);
                        _this.creditCardCtrl.valueChanges.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(_this._unsubscriber))
                            .subscribe((/**
                         * @param {?} _
                         * @return {?}
                         */
                        function (_) { return _this._splitCreditCardValue(creditQuestion4); }));
                    }
                    /**
                     * si existe la pregunta para celular, cargo el array de opciones.
                     * @type {?}
                     */
                    var celularQuestion = _this.getQuestion('CELULAR');
                    if (celularQuestion) {
                        _this.celularOpts = [];
                        celularQuestion.detail.split(',').forEach((/**
                         * @param {?} d
                         * @return {?}
                         */
                        function (d) {
                            _this.celularOpts.push({
                                label: !isNaN(parseInt(d)) ? "XX XXXX " + d : d,
                                value: d,
                            });
                        }));
                    }
                    /**
                     * Si existe la pregunta para dni, formateo las cruces a mostrar.
                     * @type {?}
                     */
                    var docQuestionExist = _this.getQuestion('DNI');
                    if (docQuestionExist) {
                        _this._splitDocValue();
                        _this.docCtrl.valueChanges.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(_this._unsubscriber))
                            .subscribe((/**
                         * @param {?} _
                         * @return {?}
                         */
                        function (_) { return _this._splitDocValue(); }));
                    }
                    /**
                     * Si existe la pregunta para debito, formateo las cruces a mostrar.
                     * @type {?}
                     */
                    var debitQuestionExist = _this.getQuestion('DEBITO');
                    if (debitQuestionExist) {
                        _this._splitDebitCardValue();
                        _this.debitCardCtrl.valueChanges.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(_this._unsubscriber))
                            .subscribe((/**
                         * @param {?} _
                         * @return {?}
                         */
                        function (_) { return _this._splitDebitCardValue(); }));
                    }
                })), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["catchError"])((/**
                 * @param {?} err
                 * @return {?}
                 */
                function (err) {
                    _this.closeModal();
                    return err;
                })));
            })));
            return _this.loader.load($mergeObs.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(_this._unsubscriber), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["catchError"])((/**
             * @param {?} error
             * @return {?}
             */
            function (error) {
                if (error && error.error && _this.CODE_ERRORS_BLOCKERS.indexOf(error.error.code) !== -1) {
                    _this.blockMessage = error.error.message;
                    error.preventErrorNotifications();
                }
                return Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["throwError"])(error);
            }))));
        });
        /**
         * Handler del paso 3
         */
        this.validateAnswers = (/**
         * @return {?}
         */
        function () {
            /** @type {?} */
            var answers = [];
            _this.questions.forEach((/**
             * @param {?} question
             * @return {?}
             */
            function (question) {
                switch (question.type) {
                    case 'DNI':
                        answers.push({ question: question, answer: _this.docCtrl.value });
                        break;
                    case 'PLAZOS_FIJOS':
                        answers.push({ question: question, answer: _this.timeDepCtrl.value });
                        break;
                    case 'CREDITO3':
                        answers.push({ question: question, answer: _this.chkNoCreditCard ? 'NO' : _this.creditCardCtrl.value });
                        break;
                    case 'CREDITO4':
                        answers.push({ question: question, answer: _this.chkNoCreditCard ? 'NO' : _this.creditCardCtrl.value });
                        break;
                    case 'PRESTAMOS':
                        answers.push({ question: question, answer: _this.loanCtrl.value });
                        break;
                    case 'DEBITO':
                        answers.push({ question: question, answer: _this.debitCardCtrl.value });
                        break;
                    case 'CELULAR':
                        answers.push({ question: question, answer: isNaN(parseInt(_this.celularCtrl.value)) ? 'NO' : _this.celularCtrl.value });
                        break;
                }
            }));
            return _this.loader.load(_this._userResetPassService.validateAnswers(_this.userInfo.id.toString(), answers))
                .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["catchError"])((/**
             * @param {?} error
             * @return {?}
             */
            function (error) {
                if (error && error.error && _this.CODE_ERRORS_BLOCKERS.indexOf(error.error.code) !== -1) {
                    _this.blockMessage = error.error.message;
                    error.preventErrorNotifications();
                }
                return Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["throwError"])(error);
            })));
        });
        /**
         * Handler del paso 4
         */
        this.doResetPassword = (/**
         * @return {?}
         */
        function () {
            if (_this.passCtrl.value !== _this.confirmPassCtrl.value) {
                _this._notificationService.error({ message: 'Las contraseñas no coinciden. Intentá nuevamente.' });
                return Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["throwError"])(null);
            }
            return _this.loader.load(_this._userResetPassService.resetPassword(_this.userInfo.id.toString(), _this.passCtrl.value));
        });
        this.closeModalObs = (/**
         * @return {?}
         */
        function () {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["of"])(true).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["tap"])((/**
             * @return {?}
             */
            function () { _this.closeModal(); })));
        });
        this.changePasswordForm = this.formBuilder.group({
            password: this.passCtrl,
            confirmpassword: this.confirmPassCtrl
        }, {
            validators: [this._lnkValidators.samePassword('Las contraseñas deben ser iguales')]
        });
    }
    /**
     * @return {?}
     */
    ResetPasswordComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
        var _this = this;
        /** @type {?} */
        var passwordValidations = [];
        passwordValidations.push(this._lnkValidators.required());
        passwordValidations.push(this._lnkValidators.repeated(this.userConfig.passwordSize.repeated));
        passwordValidations.push(this._lnkValidators.minLength(this.userConfig.passwordSize.min));
        passwordValidations.push(this._lnkValidators.maxLength(this.userConfig.passwordSize.max, this.userConfig.passwordSize.maxDescription));
        this.userConfig.passwordValidations.forEach((/**
         * @param {?} validation
         * @return {?}
         */
        function (validation) {
            passwordValidations.push(_this._lnkValidators.pattern((/** @type {?} */ (validation.regexp))));
        }));
        this.passCtrl.setValidators(passwordValidations);
        this.passCtrl.updateValueAndValidity();
        this.siteKeys = this._environmentService.env.siteKeys;
        this.showResendCode = JSON.parse(this.userConfig.visibilidadBotonReenviarOtp);
    };
    /**
     * @return {?}
     */
    ResetPasswordComponent.prototype.ngOnDestroy = /**
     * @return {?}
     */
    function () {
        this._unsubscriber.next();
        this._unsubscriber.unsubscribe();
    };
    /**
     * @return {?}
     */
    ResetPasswordComponent.prototype.executeCaptcha = /**
     * @return {?}
     */
    function () {
        this.captcha.execute();
    };
    /**
     * @param {?} response
     * @return {?}
     */
    ResetPasswordComponent.prototype.onResolveCaptchaResponsive = /**
     * @param {?} response
     * @return {?}
     */
    function (response) {
        this.tokenCaptcha = response;
    };
    /**
     * @param {?} response
     * @return {?}
     */
    ResetPasswordComponent.prototype.onResolveCaptcha = /**
     * @param {?} response
     * @return {?}
     */
    function (response) {
        if (!this.tokenCaptcha || this.tokenCaptcha === '') {
            this.tokenCaptcha = response;
            this.loader.load(this.resetPasswordRequest()).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(this._unsubscriber)).subscribe();
        }
    };
    /**
     * @return {?}
     */
    ResetPasswordComponent.prototype.isValidStepThree = /**
     * @return {?}
     */
    function () {
        var _this = this;
        /** @type {?} */
        var isValid = true;
        this.questions.forEach((/**
         * @param {?} question
         * @return {?}
         */
        function (question) {
            switch (question.type) {
                case 'DNI':
                    isValid = isValid && _this.docCtrl.valid;
                    break;
                case 'PLAZOS_FIJOS':
                    isValid = isValid && _this.timeDepCtrl.valid;
                    break;
                case 'CREDITO3':
                    isValid = isValid && (_this.chkNoCreditCard || _this.creditCardCtrl.valid);
                    break;
                case 'CREDITO4':
                    isValid = isValid && (_this.chkNoCreditCard || _this.creditCardCtrl.valid);
                    break;
                case 'PRESTAMOS':
                    isValid = isValid && _this.loanCtrl.valid;
                    break;
                case 'DEBITO':
                    isValid = isValid && _this.debitCardCtrl.valid;
                    break;
                case 'CELULAR':
                    isValid = isValid && _this.celularCtrl.valid;
                    break;
            }
        }));
        return isValid;
    };
    /**
     * @return {?}
     */
    ResetPasswordComponent.prototype.formatCreditCardValue = /**
     * @return {?}
     */
    function () {
        if (this.creditCardCtrl) {
            return this._rjust(this.creditCardCtrl.value, 4, '_');
        }
        else {
            return '___';
        }
    };
    /**
     * @return {?}
     */
    ResetPasswordComponent.prototype.onCheckCreditCardChange = /**
     * @return {?}
     */
    function () {
        if (this.chkNoCreditCard) {
            if (this.creditCardCtrl) {
                this.creditCardCtrl.setValue('');
                this.creditCardCtrl.disable();
            }
        }
        else {
            this.creditCardCtrl.enable();
        }
    };
    /**
     * @return {?}
     */
    ResetPasswordComponent.prototype.calcularAspectRatio = /**
     * @return {?}
     */
    function () {
        if (!this.responsiveService.is('xs sm')) {
            switch (this.currentType) {
                case 'DNI':
                    return '16:7';
                case 'PLAZOS_FIJOS':
                    return '16:8';
                case 'PRESTAMO':
                    return '16:8';
                case 'CREDITO3':
                    return '16:14';
                case 'CREDITO4':
                    return '16:14';
                case 'CELULAR':
                    return '16:9';
                case 'DEBITO':
                    return '16:12';
            }
        }
        else {
            switch (this.currentType) {
                case 'DNI':
                    return '16:12';
                case 'PLAZOS_FIJOS':
                    return '16:8';
                case 'PRESTAMO':
                    return '16:8';
                case 'CREDITO3':
                    return '16:22';
                case 'CREDITO4':
                    return '16:22';
                case 'CELULAR':
                    return '16:14';
                case 'DEBITO':
                    return '16:19';
            }
        }
        return '1:1';
    };
    /**
     * @private
     * @return {?}
     */
    ResetPasswordComponent.prototype._splitDocValue = /**
     * @private
     * @return {?}
     */
    function () {
        /** @type {?} */
        var question = this.getQuestion('DNI');
        if (question && question.detail) {
            /** @type {?} */
            var formated = this._rjust(this.docCtrl.value, 3, '_');
            var _a = Object(tslib__WEBPACK_IMPORTED_MODULE_13__["__read"])(question.detail.split('___'), 2), s1 = _a[0], s2 = _a[1];
            this.docSplited = [s1, formated, s2];
        }
        else {
            this.docSplited = [];
        }
    };
    /**
     * @private
     * @return {?}
     */
    ResetPasswordComponent.prototype._splitDebitCardValue = /**
     * @private
     * @return {?}
     */
    function () {
        /** @type {?} */
        var question = this.getQuestion('DEBITO');
        if (question && question.detail) {
            /** @type {?} */
            var formated = this._rjust(this.debitCardCtrl.value, 4, '_');
            var _a = Object(tslib__WEBPACK_IMPORTED_MODULE_13__["__read"])(question.detail.split('____'), 2), s1 = _a[0], s2 = _a[1];
            this.debitCardSplited = [s1, formated, s2];
        }
        else {
            this.debitCardSplited = [];
        }
    };
    /**
     * @private
     * @param {?} question
     * @return {?}
     */
    ResetPasswordComponent.prototype._splitCreditCardValue = /**
     * @private
     * @param {?} question
     * @return {?}
     */
    function (question) {
        if (question && question.detail) {
            var _a = Object(tslib__WEBPACK_IMPORTED_MODULE_13__["__read"])(question.detail.split(','), 2), marca = _a[0], serial = _a[1];
            // CREDIT03 VISA, XXXX XXXX ____ XX04 | marca: VISA, serial: XXXX XXXX ____ XX04
            // CREDIT04 VISA, XXXX XXXX XX04 ____ | marca: VISA, serial: XXXX XXXX XX04 ____
            this._setCardType(marca);
            var _b = Object(tslib__WEBPACK_IMPORTED_MODULE_13__["__read"])(serial.split('____'), 2), s1 = _b[0], s2 = _b[1];
            // CREDIT03 XXXX XXXX ____ XX04   | s1: XXXX XXXX,  s2: XX04
            //  CREDIT04 XXXX XXXX XX04 ____   | s1: XXXX XXXX XX04, s2: ''
            this.creditCardSplited = [s1, s2];
        }
        else {
            this.creditCardSplited = [];
        }
    };
    /**
     * @return {?}
     */
    ResetPasswordComponent.prototype.resendCode = /**
     * @return {?}
     */
    function () {
        var _this = this;
        /** @type {?} */
        var sub = this.loader.load(this._userResetPassService.resendTokenResetPassword(this.userInfo.id.toString()))
            .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(this._unsubscriber)).subscribe((/**
         * @return {?}
         */
        function () {
            _this._notificationService.success({
                message: _this.userConfig.leyendaReenvioMailBC || 'Reenviamos el código a tu mail'
            });
            sub.unsubscribe();
        }));
        this.disableResendCode = true;
        // Se deshabilita el boton durante 15 segundos (a pedido del banco).
        /** @type {?} */
        var subTimer = Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["timer"])(parseInt(this.userConfig.tiempoEsperaBotonReenviarOtp) * 1000).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(this._unsubscriber)).subscribe((/**
         * @return {?}
         */
        function () {
            _this.disableResendCode = false;
            subTimer.unsubscribe();
        }));
    };
    /**
     * @param {?} type
     * @return {?}
     */
    ResetPasswordComponent.prototype.getQuestion = /**
     * @param {?} type
     * @return {?}
     */
    function (type) {
        return this.questions.find((/**
         * @param {?} q
         * @return {?}
         */
        function (q) { return q.type === type; }));
    };
    /**
     * @param {?} slice
     * @return {?}
     */
    ResetPasswordComponent.prototype.onSliceChanged = /**
     * @param {?} slice
     * @return {?}
     */
    function (slice) {
        this.currentType = this.questions[slice].type;
    };
    /**
     * @return {?}
     */
    ResetPasswordComponent.prototype.closeModal = /**
     * @return {?}
     */
    function () {
        this._modalService.close();
    };
    /** Devuelve el nombre de la imagen segun el tipo de la card. */
    /**
     * Devuelve el nombre de la imagen segun el tipo de la card.
     * @private
     * @param {?} card
     * @return {?}
     */
    ResetPasswordComponent.prototype._setCardType = /**
     * Devuelve el nombre de la imagen segun el tipo de la card.
     * @private
     * @param {?} card
     * @return {?}
     */
    function (card) {
        switch (card) {
            case 'MC':
                this.cardSvgIcon = 'mastercard-color';
                break;
            case 'VISA':
                this.cardSvgIcon = 'visa-credito';
                break;
            case 'AMEX':
                this.cardSvgIcon = 'visa-credito';
                break;
            case 'MAESTRO':
                this.cardSvgIcon = 'logo-maestro';
                break;
            case 'VISA_ELECTRON':
                this.cardSvgIcon = 'visa-debito';
                break;
            case 'MASTERDEBIT':
                this.cardSvgIcon = 'master-debit';
                break;
            case 'PATAGONIA365':
                this.cardSvgIcon = 'logo-365';
                break;
            case 'P365':
                this.cardSvgIcon = 'logo-365';
                break;
        }
    };
    /** Completa el lenght faltante con el char que se pasa hacia la derecha. */
    /**
     * Completa el lenght faltante con el char que se pasa hacia la derecha.
     * @private
     * @param {?} text
     * @param {?} len
     * @param {?} char
     * @return {?}
     */
    ResetPasswordComponent.prototype._rjust = /**
     * Completa el lenght faltante con el char que se pasa hacia la derecha.
     * @private
     * @param {?} text
     * @param {?} len
     * @param {?} char
     * @return {?}
     */
    function (text, len, char) {
        if (text.length < len) {
            return text + char.repeat(len - text.length);
        }
        return text;
    };
    /**
     * @param {?} event
     * @return {?}
     */
    ResetPasswordComponent.prototype.preventSpaces = /**
     * @param {?} event
     * @return {?}
     */
    function (event) {
        if (event.key === ' ') {
            event.preventDefault();
        }
    };
    /**
     * @return {?}
     */
    ResetPasswordComponent.prototype.toShowRecomendations = /**
     * @return {?}
     */
    function () {
        this.showRecomendations = !this.showRecomendations;
    };
    ResetPasswordComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-reset-password',
                    template: "<div class=\"fh-100 fw-100 lnk-layer d-flex justify-content-center align-items-center position-absolute\">\r\n  <div *ngIf=\"blockMessage && blockMessage !== ''\">\r\n    <lnk-stepper [showStatus]=\"false\" (cancel)=\"closeModal()\">\r\n      <lnk-step>\r\n        <div class=\"w-100 text-center pt-5\" [style.height.px]=\"247\">\r\n          <svg-icon class=\"text-danger\" src=\"assets/icons/cross.svg\" [stretch]=\"false\"\r\n            [svgStyle]=\"{'width.px': 37, 'height.px': 37}\">\r\n          </svg-icon>\r\n          <p class=\"m-0 mt-4 px-5 text-size-4 font-weight-bold\">{{blockMessage}}</p>\r\n        </div>\r\n      </lnk-step>\r\n    </lnk-stepper>\r\n  </div>\r\n  <div *ngIf=\"blockMessage === ''\">\r\n    <lnk-stepper [loader]=\"loader\" [showStatus]=\"true\" (cancel)=\"closeModal()\" #stepper>\r\n      <!-- paso 1 cuil -->\r\n      <lnk-step [title]=\"userConfig?.leyendaIncialIngresoCuilBC\">\r\n        <lnk-form>\r\n          <lnk-form-field lnkInputField label=\"CUIL\">\r\n            <input #input [formControl]=\"cuilCtrl\" maxlength=\"11\" onlyNumbers>\r\n          </lnk-form-field>\r\n          <lnk-form-field lnkTemplateField *ngIf=\"platform.isMobile\">\r\n            <div class=\"w-100 d-flex justify-content-center py-2\">\r\n              <re-captcha [formControl]=\"captchaCtrl\" #captchaResponsive=\"reCaptcha\"\r\n                (resolved)=\"onResolveCaptchaResponsive($event)\" [siteKey]=\"siteKeys.responsive\">\r\n              </re-captcha>\r\n            </div>\r\n          </lnk-form-field>\r\n          <lnk-form-field lnkButtonsField *ngIf=\"platform.isMobile\" [nextHandler]=\"doClearPassword\"\r\n            nextLabel=\"Continuar\" prevLabel=\"Cancelar\" [disableNext]=\"cuilCtrl.invalid\">\r\n          </lnk-form-field>\r\n          <lnk-form-field lnkTemplateField *ngIf=\"!platform.isMobile\">\r\n            <div class=\"d-flex justify-content-center text-white mb-3 mt-5\">\r\n              <button (click)=\"executeCaptcha()\" [disabled]=\"cuilCtrl.invalid\"\r\n                [ngClass]=\"cuilCtrl.valid ? 'btn-primary gradient-90' : 'bg-gray-500'\"\r\n                class=\"btn text-size-1 px-3 py-2 text-uppercase border-0 transitive-all\">\r\n                Continuar\r\n              </button>\r\n            </div>\r\n          </lnk-form-field>\r\n        </lnk-form>\r\n      </lnk-step>\r\n\r\n      <!-- paso 2 codigo -->\r\n      <lnk-step [title]=\"userConfig?.leyedaAvisoEnvioMailBC + ' ' + userInfo?.mail\">\r\n        <lnk-form class=\"mail\">\r\n          <lnk-form-field lnkPinCodeField [label]=\"'C\u00F3digo'\" [limitToNumbers]=\"false\" [totalInputs]=\"6\"\r\n            [formControl]=\"pinCodeCtrl\">\r\n          </lnk-form-field>\r\n          <lnk-form-field lnkTemplateField *ngIf=\"showResendCode\">\r\n            <div class=\"d-flex justify-content-center my-2\">\r\n              <button class=\"btn text-size-1 text-uppercase\" (click)=\"resendCode()\"\r\n                [ngClass]=\"disableResendCode ? 'text-muted' : 'text-primary'\" [disabled]=\"disableResendCode\">\r\n                <span class=\"font-weight-bold\">{{userConfig?.botonReenviarOtp}}</span>\r\n              </button>\r\n            </div>\r\n          </lnk-form-field>\r\n          <lnk-form-field lnkButtonsField [prevHandler]=\"closeModalObs\" [nextHandler]=\"validateTokenAndGetQuestions\"\r\n            nextLabel=\"Continuar\" prevLabel=\"Cancelar\" [disableNext]=\"pinCodeCtrl.invalid\">\r\n          </lnk-form-field>\r\n        </lnk-form>\r\n      </lnk-step>\r\n\r\n      <!-- paso 3 - preguntas -->\r\n      <lnk-step [title]=\"userConfig?.leyendaPantallaPreguntasBC\">\r\n        <div class=\"px-5 bg-gray-100\">\r\n          <!-- Se maneja el aspectRatio de esta manera ya que se pidio distintos height para cada slice. -->\r\n          <div class=\"w-100 position-relative\" [aspectRatio]=\"calcularAspectRatio()\">\r\n            <!-- currentType === 'DNI' ? '16:7'\r\n: currentType === 'PLAZOS_FIJOS' ? '16:8'\r\n: currentType === 'PRESTAMO' ? '16:8'\r\n: currentType === 'CREDITO' ? '16:14'\r\n: currentType === 'CELULAR' ? '16:9'\r\n: currentType === 'DEBITO' ? '16:12' : '1:1'\"> -->\r\n            <lnk-carrousel (sliceChanged)=\"onSliceChanged($event)\" [slidesToShow]=\"1\" [showAltArrows]=\"true\">\r\n              <lnk-slide *ngFor=\"let quest of questions\">\r\n                <!-- dni -->\r\n                <ng-container *ngIf=\"quest?.type === 'DNI'\">\r\n                  <div class=\"w-100 h-100 py-2 px-5 position-absolute\">\r\n                    <lnk-form>\r\n                      <lnk-form-field lnkTemplateField>\r\n                        <div class=\"text-center pt-1 pb-3 d-flex\">\r\n                          <p class=\"m-0 w-100 text-wrap text-size-3 font-weight-bold text-grey-900\">\r\n                            <span [innerHTML]=\"userConfig?.leyendaPreguntaDni | safe: 'html'\"></span>\r\n                            <ng-container *ngIf=\"docSplited.length\">\r\n                              <span> {{docSplited[0]}}</span>\r\n                              <span [style.letter-spacing.px]=\"1\">{{docSplited[1]}}</span>\r\n                              <span>{{docSplited[2]}}</span>\r\n                            </ng-container>\r\n                          </p>\r\n                        </div>\r\n                      </lnk-form-field>\r\n                      <lnk-form-field lnkInputField label=\"D\u00EDgitos faltantes\">\r\n                        <input #input [formControl]=\"docCtrl\" mask=\"000\" [maxlength]=\"3\">\r\n                      </lnk-form-field>\r\n                    </lnk-form>\r\n                  </div>\r\n                </ng-container>\r\n\r\n                <!-- celular -->\r\n                <ng-container *ngIf=\"quest?.type === 'CELULAR'\">\r\n                  <div class=\"w-100 h-100 py-2 px-5 position-absolute\">\r\n                    <lnk-form>\r\n                      <lnk-form-field lnkTemplateField>\r\n                        <div class=\"text-center pt-1 pb-3 d-flex\">\r\n                          <span class=\"m-0 w-100 text-wrap text-size-3 font-weight-bold text-grey-900\"\r\n                            [innerHTML]=\"userConfig?.leyendaPreguntaCelular | safe: 'html'\"></span>\r\n                        </div>\r\n                      </lnk-form-field>\r\n                      <lnk-form-field lnkRadioField [formControl]=\"celularCtrl\" [options]=\"celularOpts\">\r\n                      </lnk-form-field>\r\n                    </lnk-form>\r\n                  </div>\r\n                </ng-container>\r\n\r\n                <!-- plazo fijo -->\r\n                <ng-container *ngIf=\"quest?.type === 'PLAZOS_FIJOS'\">\r\n                  <div class=\"w-100 h-100 py-2 px-5 position-absolute\">\r\n                    <lnk-form>\r\n                      <lnk-form-field lnkTemplateField>\r\n                        <div class=\"text-center pt-3 pb-4\">\r\n                          <span class=\"w-100 text-wrap text-size-3 font-weight-bold text-grey-900\"\r\n                            [innerHTML]=\"userConfig?.leyendaSiTenesPF | safe: 'html'\"></span>\r\n                        </div>\r\n                      </lnk-form-field>\r\n                      <lnk-form-field lnkSelectField [formControl]=\"timeDepCtrl\">\r\n                        <lnk-select-option value=\"SI\">SI</lnk-select-option>\r\n                        <lnk-select-option value=\"NO\">NO</lnk-select-option>\r\n                      </lnk-form-field>\r\n                    </lnk-form>\r\n                  </div>\r\n                </ng-container>\r\n\r\n                <!-- prestamo - deprecado... -->\r\n                <!-- <ng-container *ngIf=\"quest.type === 'PRESTAMO'\">\r\n      <div class=\"w-100 h-100 py-2 px-5 position-absolute\">\r\n        <lnk-form>\r\n          <lnk-form-field lnkTemplateField>\r\n            <div class=\"text-center pt-3 pb-4\">\r\n              <span class=\"text-size-3 font-weight-bold text-grey-900\">\r\n                Seleccion\u00E1 si ten\u00E9s un pr\u00E9stamo personal\r\n              </span>\r\n            </div>\r\n          </lnk-form-field>\r\n          <lnk-form-field lnkSelectField [formControl]=\"loanCtrl\">\r\n            <lnk-select-option value=\"SI\">SI</lnk-select-option>\r\n            <lnk-select-option value=\"NO\">NO</lnk-select-option>\r\n          </lnk-form-field>\r\n        </lnk-form>\r\n      </div>\r\n    </ng-container> -->\r\n\r\n                <!-- tarjeta de credito -->\r\n                <ng-container *ngIf=\"quest?.type === 'CREDITO3' || quest?.type === 'CREDITO4'\">\r\n                  <div class=\"w-100 h-100 py-2 px-5 position-absolute\">\r\n                    <div>\r\n                      <div class=\"text-center\">\r\n                        <span class=\"text-size-3 w-100 text-wrap text-grey-900 font-weight-bold\"\r\n                          [innerHTML]=\"userConfig?.leyendaPreguntaTC | safe: 'html'\">\r\n                        </span>\r\n                      </div>\r\n                      <div class=\"mt-2 custom-control custom-checkbox d-flex justify-content-center\">\r\n                        <input type=\"checkbox\" class=\"custom-control-input\" id=\"chkNCC\" [(ngModel)]=\"chkNoCreditCard\"\r\n                          (change)=\"onCheckCreditCardChange()\">\r\n                        <label class=\"custom-control-label text-gray-900 font-weight-bold text-size-2 text-label pt-1\"\r\n                          for=\"chkNCC\">\r\n                          No tengo tarjeta de cr\u00E9dito\r\n                        </label>\r\n                      </div>\r\n                    </div>\r\n                    <lnk-form>\r\n                      <!-- header -->\r\n                      <lnk-form-field lnkTemplateField>\r\n                        <div class=\"w-100 h-100 position-relative py-3 px-5\">\r\n                          <div class=\"w-100 h-100 lnk-cards-ad py-1 px-2 lnk-box-shadow position-relative\">\r\n                            <div *ngIf=\"cardSvgIcon\" class=\"w-100 position-absolute text-right pr-3\">\r\n                              <svg-icon [src]=\"'assets/icons/' + cardSvgIcon + '.svg'\" class=\"lnk-cards-logo\"\r\n                                [stretch]=\"false\"></svg-icon>\r\n                            </div>\r\n                            <div *ngIf=\"quest?.type === 'CREDITO3'\"\r\n                              class=\"d-flex justify-content-center align-items-center my-4 lh-sm\">\r\n                              <p class=\"font-weight-bold text-size-3 my-4\">\r\n                                <span>{{creditCardSplited[0]}}</span>\r\n                                <span [style.letter-spacing.px]=\"2\">{{formatCreditCardValue()}}</span>\r\n                                <span>{{creditCardSplited[1]}}</span>\r\n                              </p>\r\n                            </div>\r\n                            <div *ngIf=\"quest?.type === 'CREDITO4'\"\r\n                              class=\"d-flex justify-content-center align-items-center my-4 lh-sm\">\r\n                              <p class=\"font-weight-bold text-size-3 my-4\">\r\n                                <span>{{creditCardSplited[0]}}</span>\r\n                                <span [style.letter-spacing.px]=\"2\">{{formatCreditCardValue()}}</span>\r\n                              </p>\r\n                            </div>\r\n                          </div>\r\n                        </div>\r\n                      </lnk-form-field>\r\n                      <!-- input -->\r\n                      <lnk-form-field lnkInputField label=\"N\u00B0 de tarjeta de cr\u00E9dito\">\r\n                        <input #input [formControl]=\"creditCardCtrl\" mask=\"0000\" [maxlength]=\"4\">\r\n                      </lnk-form-field>\r\n                    </lnk-form>\r\n                  </div>\r\n                </ng-container>\r\n\r\n                <!-- tarjeta de debito -->\r\n                <ng-container *ngIf=\"quest?.type === 'DEBITO'\">\r\n                  <div class=\"w-100 h-100 py-2 px-5 position-absolute\">\r\n                    <lnk-form>\r\n                      <lnk-form-field lnkTemplateField>\r\n                        <div class=\"text-center\">\r\n                          <span class=\"w-100 text-wrap text-size-3 font-weight-bold text-grey-900\"\r\n                            [innerHTML]=\"userConfig?.leyendaPreguntaTD | safe: 'html'\"></span>\r\n                        </div>\r\n                        <div class=\"h-100 position-relative py-2 px-5\">\r\n                          <div\r\n                            class=\"lnk-box-shadow w-100 h-100 lnk-cards-ad d-flex justify-content-center align-items-center\">\r\n                            <div class=\"w-100 h-100 py-5 my-1 text-center\">\r\n                              <p class=\"font-weight-bolder text-size-3\">\r\n                                <span>{{debitCardSplited[0]}}</span>\r\n                                <span [style.letter-spacing.px]=\"2\">{{debitCardSplited[1]}}</span>\r\n                                <span>{{debitCardSplited[2]}}</span>\r\n                              </p>\r\n                            </div>\r\n                          </div>\r\n                        </div>\r\n                      </lnk-form-field>\r\n                      <lnk-form-field lnkInputField label=\"N\u00B0 de tarjeta de d\u00E9bito\">\r\n                        <input #input [formControl]=\"debitCardCtrl\" mask=\"0000\" [maxlength]=\"4\">\r\n                      </lnk-form-field>\r\n                    </lnk-form>\r\n                  </div>\r\n                </ng-container>\r\n              </lnk-slide>\r\n            </lnk-carrousel>\r\n          </div>\r\n        </div>\r\n        <lnk-form>\r\n          <lnk-form-field lnkButtonsField [prevHandler]=\"closeModalObs\" [nextHandler]=\"validateAnswers\"\r\n            [nextLabel]=\"'Continuar'\" [prevLabel]=\"'Cancelar'\" [disableNext]=\"!isValidStepThree()\">\r\n          </lnk-form-field>\r\n        </lnk-form>\r\n      </lnk-step>\r\n\r\n      <!-- paso 4 confirmacion -->\r\n      <lnk-step [title]=\"userConfig?.tituloPantallaIngresoNuevaClaveBC\">\r\n        <lnk-form>\r\n          <lnk-form-field lnkTemplateField>\r\n            <div class=\"py-3\"></div>\r\n          </lnk-form-field>\r\n          <lnk-form-field lnkPasswordField [label]=\"'Nueva contrase\u00F1a'\" [pinTips]=\"false\">\r\n            <input #input [formControl]=\"passCtrl\" type=\"password\" autocomplete=\"off\"\r\n              maxlength=\"userConfig?.passwordSize?.max\" (keydown)=\"preventSpaces($event)\">\r\n            <lnk-field-tips *ngIf=\"userConfig?.passwordValidations.length\">\r\n              <p class=\"mb-0 text-size-1 text-gray-800 font-weight-bold\">Tu contrase\u00F1a debe contener</p>\r\n              <p class=\"mb-0 text-size-1 d-flex align-items-center lh-md\"\r\n                *ngFor=\"let validation of userConfig?.passwordValidations\"\r\n                [ngClass]=\"validation?.regexp.test(passCtrl.value) ? 'text-regex' : 'text-gray-800'\">\r\n                <svg-icon class=\"d-flex align-items-center\"\r\n                  src=\"assets/icons/{{validation?.regexp.test(passCtrl.value) ? 'check-xs.svg' : 'cross-alt.svg'}}\"\r\n                  [svgStyle]=\"{ 'width.px': 9, 'height.px': 9 }\" [svgStyle]=\"false\">\r\n                </svg-icon>\r\n                <span class=\"ml-1\">{{validation.description}}</span>\r\n              </p>\r\n              <div class=\"mt-3\" lnkHollow>\r\n                <div lnkGhost lnkGhostAppearance *ngIf=\"!showRecomendations\" flexible=\"height\">\r\n                  <a href=\"javascript:;\" class=\"text-size-2 mb-3\" (click)=\"toShowRecomendations()\">\r\n                    <span [innerHtml]=\"userConfig?.verSugerenciasSeguridad | safe: 'html'\"></span>\r\n                  </a>\r\n                </div>\r\n                <div lnkGhost lnkGhostAppearance class=\"d-flex flex-column\" flexible=\"height\"\r\n                  *ngIf=\"showRecomendations\">\r\n                  <span [innerHtml]=\"userConfig?.informativaSugerenciasSeguridad | safe: 'html'\"></span>\r\n                  <a href=\"javascript:;\" class=\"text-size-2 my-3\" (click)=\"toShowRecomendations()\">\r\n                    <span [innerHtml]=\"userConfig?.ocultarSugerenciasSeguridad | safe: 'html'\"></span>\r\n                  </a>\r\n                </div>\r\n              </div>\r\n            </lnk-field-tips>\r\n          </lnk-form-field>\r\n          <lnk-form-field lnkPasswordField [label]=\"'Repetir contrase\u00F1a'\" [pinTips]=\"false\">\r\n            <input #input [formControl]=\"confirmPassCtrl\" type=\"password\" autocomplete=\"off\">\r\n          </lnk-form-field>\r\n          <lnk-form-field lnkTemplateField>\r\n            <div class=\"py-3\"></div>\r\n          </lnk-form-field>\r\n          <lnk-form-field lnkButtonsField [nextHandler]=\"doResetPassword\" [prevHandler]=\"closeModalObs\"\r\n            [nextLabel]=\"'Confirmar'\" [prevLabel]=\"'Cancelar'\"\r\n            [disableNext]=\"passCtrl.invalid || confirmPassCtrl.invalid\">\r\n          </lnk-form-field>\r\n        </lnk-form>\r\n      </lnk-step>\r\n\r\n      <!-- paso 5 finalizacion -->\r\n      <lnk-step [showBackground]=\"true\" [showCancel]=\"false\" [showStatus]=\"false\">\r\n        <lnk-form>\r\n          <lnk-form-field lnkTemplateField>\r\n            <div class=\"d-flex flex-column align-items-center justify-content-center text-white mb-5\">\r\n              <svg-icon src=\"assets/icons/check.svg\" class=\"icon-success\"></svg-icon>\r\n              <span class=\"text-size-5 font-weight-bold mt-4 mb-1 text-center\"\r\n                [innerHtml]=\"userConfig?.mensajeExitoFinalizarBC | safe : 'html'\"></span>\r\n            </div>\r\n            <div class=\"d-flex justify-content-center text-white py-5\">\r\n              <a class=\"btn btn-outline-white hover-text-white text-size-1 py-2 px-3 text-uppercase\"\r\n                (click)=\"closeModal()\">\r\n                Finalizar\r\n              </a>\r\n            </div>\r\n          </lnk-form-field>\r\n        </lnk-form>\r\n      </lnk-step>\r\n    </lnk-stepper>\r\n  </div>\r\n</div>\r\n\r\n<re-captcha *ngIf=\"!platform.isMobile\" #captcha=\"reCaptcha\" (resolved)=\"onResolveCaptcha($event)\" size=\"invisible\"\r\n  [siteKey]=\"siteKeys.normal\"></re-captcha>"
                }] }
    ];
    /** @nocollapse */
    ResetPasswordComponent.ctorParameters = function () { return [
        { type: _link_ts_web_utils__WEBPACK_IMPORTED_MODULE_9__["PlatformService"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkValidatorsService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_2__["UserResetPasswordService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkNotificationService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkBaseModalService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["ResponsiveService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkEnvironmentService"] }
    ]; };
    ResetPasswordComponent.propDecorators = {
        userConfig: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }],
        captchaResponsive: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['captchaResponsive', { static: false },] }],
        captcha: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['captcha', { static: false },] }],
        carrousel: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['carrousel', { static: false },] }],
        stepper: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['stepper', { static: false },] }]
    };
    return ResetPasswordComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/routes/captcha/captcha.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var CaptchaComponent = /** @class */ (function () {
    function CaptchaComponent(_environmentService) {
        this._environmentService = _environmentService;
    }
    /**
     * @return {?}
     */
    CaptchaComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
        this.siteKey = this._environmentService.env.siteKeys.ios;
    };
    /**
     * @param {?} response
     * @return {?}
     */
    CaptchaComponent.prototype.captchaSolved = /**
     * @param {?} response
     * @return {?}
     */
    function (response) {
        try {
            webkit.messageHandlers.didSolve.postMessage([response]);
        }
        catch (error) { }
    };
    CaptchaComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-captcha',
                    template: "<re-captcha (resolved)=\"captchaSolved($event)\" [siteKey]=\"siteKey\"></re-captcha>"
                }] }
    ];
    /** @nocollapse */
    CaptchaComponent.ctorParameters = function () { return [
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkEnvironmentService"] }
    ]; };
    return CaptchaComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/tokens/enable-unlock-user.token.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
/** @type {?} */
var ENABLE_UNLOCK_USER = new _angular_core__WEBPACK_IMPORTED_MODULE_0__["InjectionToken"]('ENABLE_UNLOCK_USER');

/**
 * @fileoverview added by tsickle
 * Generated from: lib/tokens/enable-reset-password.token.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
/** @type {?} */
var ENABLE_RESET_PASSWORD = new _angular_core__WEBPACK_IMPORTED_MODULE_0__["InjectionToken"]('ENABLE_RESET_PASSWORD');

/**
 * @fileoverview added by tsickle
 * Generated from: lib/tokens/enable-reset-user.token.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
/** @type {?} */
var ENABLE_RESET_USER = new _angular_core__WEBPACK_IMPORTED_MODULE_0__["InjectionToken"]('ENABLE_RESET_USER');

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/reset-dashboard/reset-dashboard.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var ResetDashboardComponent = /** @class */ (function () {
    function ResetDashboardComponent(_modalService, showUnlockUser, showResetPassword, showResetUser) {
        var _this = this;
        this._modalService = _modalService;
        this.showUnlockUser = showUnlockUser;
        this.showResetPassword = showResetPassword;
        this.showResetUser = showResetUser;
        this.page = 'dashboard';
        this.goToResetPassword = (/**
         * @return {?}
         */
        function () {
            _this.page = 'reset_password';
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["of"])();
        });
    }
    /**
     * @return {?}
     */
    ResetDashboardComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
        /**
         * La manganeta esta es en caso de solo existir solo una opcion de las tres
         * redirige directamente a esa opcion y no muestra el dashboard.
         */
        if (this.credentialBleached) {
            this.page = 'bleached';
        }
        else if (this.showResetPassword && !this.showResetUser && !this.showUnlockUser) {
            this.page = 'reset_password';
        }
        else if (!this.showResetPassword && this.showResetUser && !this.showUnlockUser) {
            this.page = 'reset_user';
        }
        else if (!this.showResetPassword && !this.showResetUser && this.showUnlockUser) {
            this.page = 'unlock_user';
        }
    };
    /**
     * @return {?}
     */
    ResetDashboardComponent.prototype.closeModal = /**
     * @return {?}
     */
    function () {
        this._modalService.close();
    };
    ResetDashboardComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-reset-dashboard',
                    template: "<!-- dashboard de opciones -->\r\n<div *ngIf=\"page === 'dashboard'\">\r\n  <lnk-stepper (cancel)=\"closeModal()\">\r\n    <lnk-step [title]=\"userConfig?.leyendaVistaLoginTituloRecUsuario\" [subTitle]=\"'Seleccion\u00E1 una opci\u00F3n'\">\r\n      <div class=\"row pb-5 p-4 m-0 bg-white\">\r\n        <!-- unlock user -->\r\n        <div class=\"col p-2 w-100 h-100 d-flex justify-content-center\" *ngIf=\"showUnlockUser\">\r\n          <div class=\"lnk-step-option\" (click)=\"page = 'unlock_user'\">\r\n            <div class=\"text-center\">\r\n              <svg-icon src=\"assets/icons/desbloqueo-usuario.svg\" [svgStyle]=\"{'width.px':40, 'height.px':40 }\"\r\n                [stretch]=\"false\">\r\n              </svg-icon>\r\n              <p class=\"mt-2 mb-0 text-size-2 lh-sm\">\r\n                Bloque\u00E9<br />mi usuario\r\n              </p>\r\n            </div>\r\n          </div>\r\n        </div>\r\n        <!-- reset user -->\r\n        <div class=\"col p-2 w-100 h-100 d-flex justify-content-center\" *ngIf=\"showResetUser\">\r\n          <div class=\"lnk-step-option\" (click)=\"page = 'reset_user'\">\r\n            <div class=\"text-center\">\r\n              <svg-icon src=\"assets/icons/blanqueo-usuario.svg\" [svgStyle]=\"{'width.px':40, 'height.px':40 }\"\r\n                [stretch]=\"false\">\r\n              </svg-icon>\r\n              <p class=\"mt-2 mb-0 text-size-2 lh-sm\">\r\n                Olvid\u00E9<br />mi usuario\r\n              </p>\r\n            </div>\r\n          </div>\r\n        </div>\r\n        <!-- reset password -->\r\n        <div class=\"col p-2 w-100 h-100 d-flex justify-content-center\" *ngIf=\"showResetPassword\">\r\n          <div class=\"lnk-step-option\" (click)=\"page = 'reset_password'\">\r\n            <div class=\"text-center\">\r\n              <svg-icon src=\"assets/icons/blanqueo-contrase\u00F1a.svg\" [svgStyle]=\"{'width.px':40, 'height.px':40 }\"\r\n                [stretch]=\"false\">\r\n              </svg-icon>\r\n              <p class=\"mt-2 mb-0 text-size-2 lh-sm\">\r\n                Olvid\u00E9<br />mi contrase\u00F1a\r\n              </p>\r\n            </div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </lnk-step>\r\n  </lnk-stepper>\r\n</div>\r\n\r\n<!-- bloqueado por fraude -->\r\n<div *ngIf=\"page === 'bleached'\">\r\n  <!-- step en caso de que el usuario este bloqueado por fraude -->\r\n  <lnk-stepper (cancel)=\"closeModal()\">\r\n    <lnk-step [title]=\"userConfig?.tituloBlanqueoClaveFraude\">\r\n      <lnk-form>\r\n        <lnk-form-field lnkTemplateField>\r\n          <p class=\"my-5 font-weight-bold text-center text-size-3\" [innerHTML]=\"userConfig?.leyendaBlanqueoClaveFraude\">\r\n          </p>\r\n        </lnk-form-field>\r\n        <lnk-form-field lnkButtonsField [nextHandler]=\"goToResetPassword\" [showPrev]=\"false\">\r\n        </lnk-form-field>\r\n      </lnk-form>\r\n    </lnk-step>\r\n  </lnk-stepper>\r\n</div>\r\n\r\n<!-- blanqueo de contrase\u00F1a -->\r\n<div *ngIf=\"page === 'reset_password'\">\r\n  <lnk-reset-password [userConfig]=\"userConfig\"></lnk-reset-password>\r\n</div>\r\n\r\n<!-- blanqueo de usuario -->\r\n<div *ngIf=\"page === 'reset_user'\">\r\n  <lnk-reset-user [userConfig]=\"userConfig\"></lnk-reset-user>\r\n</div>\r\n\r\n<!-- desbloqueo de usuario -->\r\n<div *ngIf=\"page === 'unlock_user'\">\r\n  <lnk-unlock-user [userConfig]=\"userConfig\"></lnk-unlock-user>\r\n</div>\r\n"
                }] }
    ];
    /** @nocollapse */
    ResetDashboardComponent.ctorParameters = function () { return [
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkBaseModalService"] },
        { type: Boolean, decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Inject"], args: [ENABLE_UNLOCK_USER,] }] },
        { type: Boolean, decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Inject"], args: [ENABLE_RESET_PASSWORD,] }] },
        { type: Boolean, decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Inject"], args: [ENABLE_RESET_USER,] }] }
    ]; };
    ResetDashboardComponent.propDecorators = {
        userConfig: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }],
        credentialBleached: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }]
    };
    return ResetDashboardComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/reset-dashboard/unlock-user/unlock-user.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var UnlockUserComponent = /** @class */ (function () {
    function UnlockUserComponent(_lnkValidators, _userService, _modalService, _unlockUserService, _environmentService, _notificationService, _formatterService, platform) {
        var _this = this;
        this._lnkValidators = _lnkValidators;
        this._userService = _userService;
        this._modalService = _modalService;
        this._unlockUserService = _unlockUserService;
        this._environmentService = _environmentService;
        this._notificationService = _notificationService;
        this._formatterService = _formatterService;
        this.platform = platform;
        this._captchaResponse = '';
        this._unsubscriber = new rxjs__WEBPACK_IMPORTED_MODULE_7__["Subject"]();
        this.canResend = true;
        this.showResendCode = false;
        this.loader = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["Loader"]();
        this.cuilCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [
            this._lnkValidators.required(),
            this._lnkValidators.numeric(),
            this._lnkValidators.minLength(10),
            this._lnkValidators.maxLength(11),
        ]);
        this.otpCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [
            this._lnkValidators.required(),
            this._lnkValidators.minLength(6),
            this._lnkValidators.maxLength(6),
        ]);
        this.captchaCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('');
        this.doCloseModal = (/**
         * @return {?}
         */
        function () {
            _this.closeModal();
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["of"])();
        });
        this.closeModal = (/**
         * @return {?}
         */
        function () {
            _this._modalService.close();
        });
        this.doUnlockRequest = (/**
         * @return {?}
         */
        function () {
            return _this.loader.load(_this._unlockUserService.unlockRequest(_this.cuilCtrl.value, _this.tokenCaptcha))
                .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(_this._unsubscriber), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["tap"])((/**
             * @param {?} resp
             * @return {?}
             */
            function (resp) {
                _this._unlockReqSuccess = resp;
            })), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["catchError"])((/**
             * @param {?} e
             * @return {?}
             */
            function (e) {
                _this._captcha.reset();
                _this._captchaResponse = '';
                throw e;
            })));
        });
        this.doUnlockUser = (/**
         * @return {?}
         */
        function () {
            return _this.loader.load(_this._unlockUserService.unlockUser(_this._unlockReqSuccess.userId, _this._unlockReqSuccess.hash, _this.otpCtrl.value));
        });
    }
    Object.defineProperty(UnlockUserComponent.prototype, "ofuscateEmail", {
        get: /**
         * @return {?}
         */
        function () {
            if (this._unlockReqSuccess && this._unlockReqSuccess.email) {
                return this._unlockReqSuccess.email;
            }
            return (this._userService.user && this._userService.user.email) ?
                this._formatterService.email.fromString(this._userService.user.email).ofuscated :
                '';
        },
        enumerable: true,
        configurable: true
    });
    /**
     * @return {?}
     */
    UnlockUserComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
        this.siteKeys = this._environmentService.env.siteKeys;
        this.showResendCode = JSON.parse(this.userConfig.visibilidadBotonReenviarOtp);
    };
    /**
     * @return {?}
     */
    UnlockUserComponent.prototype.executeCaptcha = /**
     * @return {?}
     */
    function () {
        this._captcha.execute();
    };
    /**
     * @param {?} captcha
     * @return {?}
     */
    UnlockUserComponent.prototype.onResolveCaptcha = /**
     * @param {?} captcha
     * @return {?}
     */
    function (captcha) {
        var _this = this;
        if (!this._captchaResponse || this._captchaResponse === '') {
            this._captchaResponse = captcha;
            this.loader.load(this._unlockUserService.unlockRequest(this.cuilCtrl.value, captcha))
                .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(this._unsubscriber))
                .subscribe({
                next: (/**
                 * @param {?} response
                 * @return {?}
                 */
                function (response) {
                    _this._unlockReqSuccess = response;
                    _this._stepper.goTo(_this._stepTwo);
                }),
                error: (/**
                 * @param {?} _
                 * @return {?}
                 */
                function (_) {
                    _this._captcha.reset();
                    _this._captchaResponse = '';
                })
            });
        }
    };
    /**
     * @return {?}
     */
    UnlockUserComponent.prototype.resendCode = /**
     * @return {?}
     */
    function () {
        var _this = this;
        this.loader
            .load(this._unlockUserService.resendToken(this._unlockReqSuccess.userId, this._unlockReqSuccess.hash))
            .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(this._unsubscriber))
            .subscribe((/**
         * @return {?}
         */
        function () {
            _this._notificationService.success({
                message: _this.userConfig.leyendaReenvioMailBC || 'Reenviamos el código a tu mail'
            });
        }));
        this.canResend = false;
        /** @type {?} */
        var sub = Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["timer"])(parseInt(this.userConfig.tiempoEsperaBotonReenviarOtp) * 1000).subscribe((/**
         * @return {?}
         */
        function () {
            sub.unsubscribe();
            _this.canResend = true;
        }));
    };
    /**
     * @param {?} response
     * @return {?}
     */
    UnlockUserComponent.prototype.onResolveCaptchaResponsive = /**
     * @param {?} response
     * @return {?}
     */
    function (response) {
        this.tokenCaptcha = response;
    };
    UnlockUserComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-unlock-user',
                    template: "<lnk-stepper #stepper=\"stepper\" [loader]=\"loader\" (cancel)=\"closeModal()\">\r\n\r\n  <!-- step 1 - cuil -->\r\n  <lnk-step [title]=\"userConfig?.tituloDesbloqueoUsrCuil\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"py-3\"></div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkInputField>\r\n        <input #input type=\"text\" [formControl]=\"cuilCtrl\" onlyNumbers>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"py-3 text-center\"></div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkTemplateField *ngIf=\"platform.isMobile\">\r\n        <div class=\"w-100 d-flex justify-content-center py-2\">\r\n          <re-captcha [formControl]=\"captchaCtrl\" #captchaResponsive=\"reCaptcha\"\r\n            (resolved)=\"onResolveCaptchaResponsive($event)\" [siteKey]=\"siteKeys.responsive\">\r\n          </re-captcha>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkTemplateField *ngIf=\"!platform.isMobile\">\r\n        <div lnkHollow class=\"d-flex justify-content-center py-3\">\r\n          <button lnkGhost lnkGhostAppearance (click)=\"executeCaptcha()\" *ngIf=\"!platform.isMobile\"\r\n            [disabled]=\"cuilCtrl.invalid\" [class.btn-primary]=\"!cuilCtrl.invalid\"\r\n            [class.gradient-90]=\"!cuilCtrl.invalid\" [class.bg-gray-500]=\"cuilCtrl.invalid\"\r\n            class=\"btn text-size-1 px-3 py-2 text-uppercase transitive-all border-0 mx-2\">\r\n            Continuar\r\n          </button>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField *ngIf=\"platform.isMobile\" [nextHandler]=\"doUnlockRequest\" nextLabel=\"Continuar\"\r\n        prevLabel=\"Cancelar\" [disableNext]=\"cuilCtrl.invalid || !tokenCaptcha\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <!-- step 2 - otp -->\r\n  <lnk-step #stepTwo=\"step\" [title]=\"'Ingres\u00E1 el c\u00F3digo que te enviamos a tu casilla de correo ' + ofuscateEmail\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkPinCodeField [label]=\"'C\u00F3digo'\" [limitToNumbers]=\"false\" [totalInputs]=\"6\"\r\n        [formControl]=\"otpCtrl\">\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkTemplateField *ngIf=\"showResendCode\">\r\n        <div class=\"py-3 text-center\">\r\n          <button class=\"btn text-primary text-uppercase text-size-1\" (click)=\"resendCode()\" [disabled]=\"!canResend\"\r\n            [innerHTML]=\"userConfig?.botonReenviarOtp | safe: 'html'\">\r\n          </button>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextLabel]=\"'Continuar'\" [prevLabel]=\"'Cancelar'\" [prevHandler]=\"doCloseModal\"\r\n        [nextHandler]=\"doUnlockUser\" [disableNext]=\"otpCtrl.invalid\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <!-- step 3 - confirmacion -->\r\n  <lnk-step [showBackground]=\"true\" [showCancel]=\"false\" [showStatus]=\"false\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column align-items-center justify-content-center text-white mb-5\">\r\n          <svg-icon src=\"assets/icons/check.svg\" class=\"icon-success\"></svg-icon>\r\n          <span class=\"text-size-5 font-weight-bold mt-4 mb-1 text-center\"\r\n            [innerHTML]=\"userConfig?.LeyendaExitoUsrDesbloqueo | safe: 'html'\">\r\n          </span>\r\n        </div>\r\n        <div class=\"d-flex justify-content-center text-white py-5\">\r\n          <a class=\"btn btn-outline-white hover-text-white text-size-1 py-2 px-3 text-uppercase\" (click)=\"closeModal()\">\r\n            Finalizar\r\n          </a>\r\n        </div>\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n</lnk-stepper>\r\n\r\n\r\n<re-captcha #captcha=\"reCaptcha\" size=\"invisible\" *ngIf=\"!platform.isMobile\" (resolved)=\"onResolveCaptcha($event)\"\r\n  [siteKey]=\"siteKeys.normal\">\r\n</re-captcha>\r\n"
                }] }
    ];
    /** @nocollapse */
    UnlockUserComponent.ctorParameters = function () { return [
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkValidatorsService"] },
        { type: _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_15__["LnkUserService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkBaseModalService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_2__["UnlockUserservice"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkEnvironmentService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkNotificationService"] },
        { type: _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_15__["LnkFormatService"] },
        { type: _link_ts_web_utils__WEBPACK_IMPORTED_MODULE_9__["PlatformService"] }
    ]; };
    UnlockUserComponent.propDecorators = {
        userConfig: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }],
        captchaResponsive: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['captchaResponsive', { static: false },] }],
        _captcha: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['captcha', { static: false },] }],
        _stepTwo: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['stepTwo', { static: false, read: _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_6__["LnkStepComponent"] },] }],
        _stepper: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['stepper', { static: false, read: _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_6__["LnkStepperComponent"] },] }]
    };
    return UnlockUserComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/reset-dashboard/reset-user/reset-user.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var ResetUserComponent = /** @class */ (function () {
    function ResetUserComponent(_resetUserService, platformService, _modalService, _configService, _environmentService, _validators) {
        var _this = this;
        this._resetUserService = _resetUserService;
        this.platformService = platformService;
        this._modalService = _modalService;
        this._configService = _configService;
        this._environmentService = _environmentService;
        this._validators = _validators;
        this.captchaResponse = '';
        this._unsubscriber = new rxjs__WEBPACK_IMPORTED_MODULE_7__["Subject"]();
        this.loader = new _link_ts_utils__WEBPACK_IMPORTED_MODULE_5__["Loader"]();
        this.termController = new _link_config_hb3_client__WEBPACK_IMPORTED_MODULE_10__["TermController"](_link_config_hb3_client__WEBPACK_IMPORTED_MODULE_10__["TermID"].TYC_HB3_BLANQUEAR_USUARIO);
        this.usarPrefijoHBNet = true;
        this.hbnetCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_3__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["Validators"].maxLength(20)]);
        this.passCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_3__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["Validators"].maxLength(6), _angular_forms__WEBPACK_IMPORTED_MODULE_3__["Validators"].minLength(6)]);
        this.newAliasCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"]('');
        this.termsCtrl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormControl"](false);
        this.nextStep = (/**
         * @return {?}
         */
        function () {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["of"])();
        });
        this.doResetRequest = (/**
         * @return {?}
         */
        function () {
            _this.loader
                .load(_this._resetUserService.resetRequest(_this.hbnetCtrl.value, _this.passCtrl.value, _this.captchaResponse))
                .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["takeUntil"])(_this._unsubscriber))
                .subscribe({
                next: (/**
                 * @param {?} response
                 * @return {?}
                 */
                function (response) {
                    _this._resetReqSuccess = response;
                    _this._stepper.goTo(_this.stepThree);
                }),
                error: (/**
                 * @param {?} _
                 * @return {?}
                 */
                function (_) {
                    _this._captcha.reset();
                    _this.captchaResponse = '';
                })
            });
        });
        this.termsHandler = (/**
         * @return {?}
         */
        function () {
            return _this._configService.getTerms(_this.termController.termID).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["map"])((/**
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
        this.scheduleReset = (/**
         * @return {?}
         */
        function () {
            // if (this.termController.showTerms && this.termsAccepted) {
            //   return this._configService.acceptTermsVersionAndGo(this.termController.termID, this.termController.versionRead, this.doScheduleReset());
            // } else {
            return _this.doScheduleReset();
            // }
        });
        this.doScheduleReset = (/**
         * @return {?}
         */
        function () {
            return _this.loader
                .load(_this._resetUserService.reset(_this._resetReqSuccess.userId, _this._resetReqSuccess.hash, _this.newAliasCtrl.value));
        });
    }
    Object.defineProperty(ResetUserComponent.prototype, "termsAccepted", {
        get: /**
         * @return {?}
         */
        function () {
            return !this.termsCtrl ? null : this.termsCtrl.value;
        },
        enumerable: true,
        configurable: true
    });
    /**
     * @return {?}
     */
    ResetUserComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
        var _this = this;
        this.siteKeys = this._environmentService.env.siteKeys;
        this.loader
            .load(this._configService.mustShowTerms(this.termController.termID))
            .subscribe((/**
         * @param {?} mustShow
         * @return {?}
         */
        function (mustShow) {
            _this.termController.showTerms = mustShow;
        }));
        this.usarPrefijoHBNet = JSON.parse(this.userConfig.utilizarPrefijoHbnet);
        /** @type {?} */
        var newAliasValidators = [];
        newAliasValidators.push(this._validators.required());
        newAliasValidators.push(this._validators.minLength(this.userConfig.userSize.min));
        newAliasValidators.push(this._validators.maxLength(this.userConfig.userSize.max));
        this.userConfig.userValidations.forEach((/**
         * @param {?} validation
         * @return {?}
         */
        function (validation) {
            newAliasValidators.push(_this._validators.pattern((/** @type {?} */ (validation.regexp)), validation.description));
        }));
        this.newAliasCtrl.setValidators(newAliasValidators);
    };
    /**
     * @return {?}
     */
    ResetUserComponent.prototype.prevStep = /**
     * @return {?}
     */
    function () {
        this._stepper.prev();
    };
    /**
     * @return {?}
     */
    ResetUserComponent.prototype.executeCaptcha = /**
     * @return {?}
     */
    function () {
        this._captcha.execute();
    };
    /**
     * @param {?} captcha
     * @return {?}
     */
    ResetUserComponent.prototype.onResolveCaptcha = /**
     * @param {?} captcha
     * @return {?}
     */
    function (captcha) {
        if (!this.captchaResponse) {
            this.captchaResponse = captcha;
            this.doResetRequest();
        }
    };
    /**
     * @return {?}
     */
    ResetUserComponent.prototype.closeModal = /**
     * @return {?}
     */
    function () {
        this._modalService.close();
    };
    /**
     * @param {?} event
     * @return {?}
     */
    ResetUserComponent.prototype.preventSpaces = /**
     * @param {?} event
     * @return {?}
     */
    function (event) {
        if (event.key === ' ') {
            event.preventDefault();
        }
    };
    ResetUserComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-reset-user',
                    template: "<lnk-stepper #stepper=\"stepper\" [loader]=\"loader\" (cancel)=\"closeModal()\">\r\n\r\n  <!-- step 1 - init -->\r\n  <lnk-step [title]=\"userConfig?.tituloTransaccionBlanquearUsuario\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"py-2\">\r\n          <p class=\"text-size-2 text-gray-900\" [innerHTML]=\"userConfig?.leyendaDescriptivaBlanquearUsuario\">\r\n          </p>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"nextStep\" [nextLabel]=\"'Continuar'\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <!-- step 2 - usuario de cajero -->\r\n  <lnk-step [title]=\"userConfig?.leyendaIngresoDatosBlanquearUsuario\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField [pinTips]=\"true\">\r\n        <div class=\"d-flex flex-column lnk-field-accessor my-2\">\r\n          <span class=\"font-weight-bold text-size-2 text-gray-900 transitive-all ml-1 pl-3 pr-1\">Usuario</span>\r\n          <div class=\"lnk-select-field border m-1 d-flex flex-column bg-white\">\r\n            <div class=\"lnk-select-header ml-3 d-flex align-items-center text-size-2 text-gray-800\">\r\n              <div *ngIf=\"usarPrefijoHBNet\" class=\"d-flex justify-content-center\">\r\n                <span [innerHtml]=\"userConfig?.prefijoTicketHbnet | safe: 'html'\">HB-</span>\r\n              </div>\r\n              <input [formControl]=\"hbnetCtrl\" autocomplete=\"off\" maxlength=\"20\"\r\n                class=\"outline-none bg-white text-size-2 text-gray-800 d-flex overflow-hidden transitive-all text-uppercase\">\r\n            </div>\r\n          </div>\r\n        </div>\r\n        <lnk-field-tips>\r\n          <span>Usuario alfanum\u00E9rico que figura en el ticket</span>\r\n        </lnk-field-tips>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkPasswordField [label]=\"'Clave'\">\r\n        <input #input maxlength=\"6\" [formControl]=\"passCtrl\" type=\"password\" (keydown)=\"preventSpaces($event)\"\r\n          onlyNumbers>\r\n        <lnk-field-tips>\r\n          <span class=\"text-gray-800\">Clave de 6 d\u00EDgitos generada por vos en el cajero</span>\r\n        </lnk-field-tips>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkTemplateField *ngIf=\"platformService.isMobile\">\r\n        <div class=\"w-100 d-flex justify-content-center py-2\">\r\n          <re-captcha #captchaResponsive=\"reCaptcha\" (resolved)=\"onResolveCaptcha($event)\"\r\n            [siteKey]=\"siteKeys.responsive\">\r\n          </re-captcha>\r\n        </div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField *ngIf=\"platformService.isMobile\" [nextHandler]=\"doResetRequest\"\r\n        nextLabel=\"Continuar\" prevLabel=\"Cancelar\" [disableNext]=\"hbnetCtrl.invalid || passCtrl.invalid\">\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"my-2\"></div>\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkTemplateField *ngIf=\"!platformService.isMobile\">\r\n        <div lnkHollow class=\"d-flex justify-content-center pb-2 pt-3\">\r\n          <button lnkGhost lnkGhostAppearance (click)=\"prevStep()\"\r\n            class=\"btn btn-link text-size-1 px-3 py-2 mx-2 text-uppercase text-gray-800\">\r\n            Volver\r\n          </button>\r\n          <button lnkGhost lnkGhostAppearance #nextButton (click)=\"executeCaptcha()\"\r\n            [disabled]=\"passCtrl.invalid || hbnetCtrl.invalid\"\r\n            [ngClass]=\"passCtrl.invalid || hbnetCtrl.invalid ? 'bg-gray-500' : 'btn-primary gradient-90'\"\r\n            class=\"btn text-size-1 px-3 py-2 text-uppercase transitive-all border-0 mx-2\">\r\n            Continuar\r\n          </button>\r\n        </div>\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <!-- step 3 - nuevo alias -->\r\n  <lnk-step #stepThree [title]=\"userConfig?.leyendaIngresoNuevoUsuarioBlanquearUsuario\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkInputField [label]=\"'Nuevo usuario'\">\r\n        <input #input type=\"text\" [formControl]=\"newAliasCtrl\">\r\n        <lnk-field-tips *ngIf=\"userConfig?.userSize?.tips\">\r\n          <span class=\"text-size-2 text-gray-800\" [innerHtml]=\"userConfig?.userSize?.tips | safe: 'html'\">\r\n          </span>\r\n        </lnk-field-tips>\r\n      </lnk-form-field>\r\n      <lnk-form-field *ngIf=\"termController?.showTerms\" lnkTermsField [formControl]=\"termsCtrl\"\r\n        [downloadHandler]=\"downloadHandler\" [termsHandler]=\"termsHandler\">\r\n      </lnk-form-field>\r\n      <lnk-form-field lnkButtonsField [nextHandler]=\"scheduleReset\" [showPrev]=\"false\"\r\n        [disableNext]=\"(termController?.showTerms && !termsAccepted) || newAliasCtrl.invalid\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <!-- step 4 - confirmacion -->\r\n  <lnk-step [showBackground]=\"true\" [showCancel]=\"false\" [showStatus]=\"false\">\r\n    <lnk-form>\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column align-items-center justify-content-center text-white mb-5\">\r\n          <svg-icon src=\"assets/icons/check.svg\" class=\"icon-success\"></svg-icon>\r\n          <span class=\"text-size-5 font-weight-bold mt-4 mb-1 text-center\"\r\n            [innerHTML]=\"userConfig?.leyendaExitoBlanquearUsuario\">\r\n          </span>\r\n        </div>\r\n        <div class=\"d-flex justify-content-center text-white py-5\">\r\n          <a class=\"btn btn-outline-white hover-text-white text-size-1 py-2 px-3 text-uppercase\" (click)=\"closeModal()\">\r\n            Finalizar\r\n          </a>\r\n        </div>\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n</lnk-stepper>\r\n\r\n<re-captcha #captcha=\"reCaptcha\" size=\"invisible\" (resolved)=\"onResolveCaptcha($event)\" [siteKey]=\"siteKeys.normal\">\r\n</re-captcha>"
                }] }
    ];
    /** @nocollapse */
    ResetUserComponent.ctorParameters = function () { return [
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_2__["UserResetService"] },
        { type: _link_ts_web_utils__WEBPACK_IMPORTED_MODULE_9__["PlatformService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkBaseModalService"] },
        { type: _link_config_hb3_client__WEBPACK_IMPORTED_MODULE_10__["GeneralConfigService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkEnvironmentService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkValidatorsService"] }
    ]; };
    ResetUserComponent.propDecorators = {
        userConfig: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }],
        _captcha: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['captcha', { static: false },] }],
        _stepper: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['stepper', { static: false, read: _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_6__["LnkStepperComponent"] },] }],
        stepThree: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["ViewChild"], args: ['stepThree', { static: false, read: _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_6__["LnkStepComponent"] },] }]
    };
    return ResetUserComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/expired-password/expired-password.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var ExpiredPasswordComponent = /** @class */ (function () {
    function ExpiredPasswordComponent(formBuilder, validators, _modalService, _configUser, _notifications, _userUpdate, _userService, _refreshingSessionService, _authService) {
        var _this = this;
        this.formBuilder = formBuilder;
        this.validators = validators;
        this._modalService = _modalService;
        this._configUser = _configUser;
        this._notifications = _notifications;
        this._userUpdate = _userUpdate;
        this._userService = _userService;
        this._refreshingSessionService = _refreshingSessionService;
        this._authService = _authService;
        this.stepperLoader = new _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["Loader"]();
        this.showRecomendations = false;
        this.changePassword = (/**
         * @return {?}
         */
        function () {
            return _this._userUpdate.updatePassword(_this.oldPassword, _this.password).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_11__["catchError"])((/**
             * @param {?} error
             * @return {?}
             */
            function (error) {
                if (error && error.error && error.error.code === 'USR_CHP000_BAD_PASSWORD_BLOCK') {
                    error.preventErrorNotifications();
                    _this.close(true);
                    setTimeout((/**
                     * @return {?}
                     */
                    function () {
                        _this._notifications.error({ message: error.error.message });
                        // this._notifications.error({ message: 'lalalaaaaaaaaaaaaaaaaaaaaa' });
                    }), 500);
                }
                return Object(rxjs__WEBPACK_IMPORTED_MODULE_7__["throwError"])(error);
            })));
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
    Object.defineProperty(ExpiredPasswordComponent.prototype, "oldPassword", {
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
    Object.defineProperty(ExpiredPasswordComponent.prototype, "password", {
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
    Object.defineProperty(ExpiredPasswordComponent.prototype, "passwordConfirm", {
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
    ExpiredPasswordComponent.prototype.ngOnInit = /**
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
                _this._userService.setDataSessionTime(parseInt(_this.configuration.tiempoInactividadSesion), _this.configuration.leyendaInactividadGenerales, _this.configuration.cerrarSesionInactividadGenerales, _this.configuration.continuarOpInactividadGenerales);
                _this._refreshingSessionService.onRefreshing.subscribe((/**
                 * @return {?}
                 */
                function () {
                    _this._authService.refresh().subscribe({
                        error: (/**
                         * @param {?} err
                         * @return {?}
                         */
                        function (err) {
                            _this._notifications.unauthorized();
                        })
                    });
                }));
            })
        });
    };
    /**
     * @param {?} refresh
     * @return {?}
     */
    ExpiredPasswordComponent.prototype.close = /**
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
    ExpiredPasswordComponent.prototype.onKeydown = /**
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
    ExpiredPasswordComponent.prototype.toShowRecomendations = /**
     * @return {?}
     */
    function () {
        this.showRecomendations = !this.showRecomendations;
    };
    ExpiredPasswordComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-expired-password',
                    template: "<lnk-stepper [showStatus]=\"false\" (cancel)=\"close(false)\" [loader]=\"stepperLoader\">\r\n  <lnk-step [title]=\"configuration?.tituloClaveExpiradaLogin\" [subTitle]=\"configuration?.leyendaClaveExpiradaLogin1\">\r\n    <lnk-form>\r\n\r\n      <lnk-form-field lnkPasswordField [label]=\"'Contrase\u00F1a actual'\">\r\n        <input #input [maxlength]=\"configuration?.passwordSize.max\" [formControl]=\"oldPasswordControl\" type=\"password\"\r\n          (keydown)=\"onKeydown($event)\">\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkPasswordField [label]=\"configuration?.leyendaClaveExpiradaLogin2\">\r\n        <input #input [maxlength]=\"configuration?.passwordSize.max\" [formControl]=\" passwordControl\" type=\"password\"\r\n          (keydown)=\"onKeydown($event)\">\r\n        <lnk-field-tips>\r\n          <span class=\"text-gray-800 font-weight-bolder text-size-1\">Tu contrase\u00F1a\r\n            debe contener\r\n          </span>\r\n          <span class=\"d-flex flex-row justify-content-start align-items-start regex-leyend\"\r\n            *ngFor=\"let validation of configuration?.passwordValidations \"\r\n            [class.text-regex]=\"validation?.regexp.test(password)\">\r\n            <svg-icon class=\"text-regex\" [hidden]='!validation?.regexp.test(password)' src=\"assets/icons/check-xs.svg\"\r\n              [svgStyle]=\"{ 'width.px':14, 'height.px':14}\" alt=\"\">\r\n            </svg-icon>\r\n            <svg-icon class=\"text-muted\" [hidden]='validation?.regexp.test(password)' src=\"assets/icons/cross-alt.svg\"\r\n              [svgStyle]=\"{ 'width.px':14, 'height.px':14}\" alt=\"\">\r\n            </svg-icon>\r\n            <span class=\"ml-1 text-size-2\">{{validation.description}} </span>\r\n          </span>\r\n          <div class=\"mt-3\" lnkHollow>\r\n            <div lnkGhost lnkGhostAppearance *ngIf=\"!showRecomendations\" flexible=\"height\">\r\n              <a href=\"javascript:;\" class=\"text-size-2 mb-3\" (click)=\"toShowRecomendations()\">\r\n                <span [innerHtml]=\"configuration?.verSugerenciasSeguridad | safe: 'html'\"></span>\r\n              </a>\r\n            </div>\r\n            <div lnkGhost lnkGhostAppearance class=\"d-flex flex-column\" flexible=\"height\" *ngIf=\"showRecomendations\">\r\n              <span [innerHtml]=\"configuration?.informativaSugerenciasSeguridad | safe: 'html'\"></span>\r\n              <a href=\"javascript:;\" class=\"text-size-2 my-3\" (click)=\"toShowRecomendations()\">\r\n                <span [innerHtml]=\"configuration?.ocultarSugerenciasSeguridad | safe: 'html'\"></span>\r\n              </a>\r\n            </div>\r\n          </div>\r\n        </lnk-field-tips>\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkPasswordField label=\"Repetir contrase\u00F1a\">\r\n        <input #input [formControl]=\"confirmPasswordControl\" type=\"password\" (keydown)=\"onKeydown($event)\">\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkButtonsField nextLabel=\"Confirmar\" pravLabel=\"Volver\" [nextHandler]=\"changePassword\"\r\n        [disableNext]=\"changePasswordForm.invalid || passwordControl.value !== confirmPasswordControl.value\">\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n\r\n  <lnk-step [showBackground]=\" true\" [showCancel]=\"false\" [showStatus]=\"false\" [showIndex]=\"false\">\r\n    <lnk-form class=\"lnk-confirm-form\">\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex flex-column align-items-center justify-content-center text-white mb-5\">\r\n          <svg-icon src=\"assets/icons/check.svg\"></svg-icon>\r\n          <span class=\"text-size-5 font-weight-bold mt-4 text-center\"\r\n            [innerHTML]=\"configuration?.leyendaExitoClaveExpiradaLogin | safe: 'html'\"></span>\r\n        </div>\r\n      </lnk-form-field>\r\n\r\n      <lnk-form-field lnkTemplateField>\r\n        <div class=\"d-flex justify-content-center text-white mt-5 mb-4\">\r\n          <button class=\"btn btn-outline-white hover-text-white text-size-1 py-2 px-3 text-uppercase\"\r\n            (click)=\"close(true)\">Finalizar</button>\r\n        </div>\r\n      </lnk-form-field>\r\n    </lnk-form>\r\n  </lnk-step>\r\n</lnk-stepper>\r\n"
                }] }
    ];
    /** @nocollapse */
    ExpiredPasswordComponent.ctorParameters = function () { return [
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkValidatorsService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkBaseModalService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_2__["UserConfigurationsService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkNotificationService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_2__["UserUpdateService"] },
        { type: _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_15__["LnkUserService"] },
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkLayoutExpiringSessionListenerService"] },
        { type: _link_users_hb3_client__WEBPACK_IMPORTED_MODULE_2__["AuthService"] }
    ]; };
    ExpiredPasswordComponent.propDecorators = {
        configuration: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }]
    };
    return ExpiredPasswordComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/sugestion-password.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var SugestionPasswordComponent = /** @class */ (function () {
    function SugestionPasswordComponent(_modalService) {
        this._modalService = _modalService;
    }
    /**
     * @return {?}
     */
    SugestionPasswordComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
    };
    /**
     * @param {?} refresh
     * @return {?}
     */
    SugestionPasswordComponent.prototype.closeModal = /**
     * @param {?} refresh
     * @return {?}
     */
    function (refresh) {
        this._modalService.close([refresh]);
    };
    SugestionPasswordComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-sugestion-password',
                    template: "\n    <lnk-stepper [showStatus]=\"false\" (cancel)=\"closeModal(false)\">\n      <lnk-step [title]=\"'Sugerencias de seguridad para tu contrase\u00F1a'\">\n        <lnk-form>\n          <lnk-form-field lnkTemplateField>\n          <div class=\"d-flex flex-column mb-3\">\n            <span class=\"text-size-2 pb-2\" [innerHtml]=\"userConfig?.informativaSugerenciasSeguridad | safe: 'html'\"></span>\n        </div>\n          </lnk-form-field>\n        </lnk-form>\n      </lnk-step>\n    </lnk-stepper>\n  "
                }] }
    ];
    /** @nocollapse */
    SugestionPasswordComponent.ctorParameters = function () { return [
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkBaseModalService"] }
    ]; };
    SugestionPasswordComponent.propDecorators = {
        userConfig: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }]
    };
    return SugestionPasswordComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/components/active-session/active-session.component.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var ActiveSessionComponent = /** @class */ (function () {
    function ActiveSessionComponent(_modalService) {
        this._modalService = _modalService;
    }
    /**
     * @return {?}
     */
    ActiveSessionComponent.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
    };
    /**
     * @param {?} refresh
     * @return {?}
     */
    ActiveSessionComponent.prototype.closeModal = /**
     * @param {?} refresh
     * @return {?}
     */
    function (refresh) {
        this._modalService.close([refresh]);
    };
    ActiveSessionComponent.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Component"], args: [{
                    selector: 'lnk-active-session',
                    template: "\n    <lnk-stepper [showStatus]=\"false\" (cancel)=\"closeModal(false)\">\n      <lnk-step>\n        <lnk-form>\n          <lnk-form-field lnkTemplateField>\n            <div class=\"d-flex flex-column align-items-center  mb-4\">\n              <svg-icon class=\"text-danger\" src=\"assets/icons/cross-sm.svg\"></svg-icon>\n              <span class=\"text-size-5 font-weight-bolder py-4 text-center\" [innerHtml]=\"configuration?.tituloErrorSesionActivaMultisesion | safe: 'html'\"></span>\n              <span class=\"text-size-3 py-4 text-center\" [innerHtml]=\"configuration?.leyendaInfoSesionActivaMultisesion | safe: 'html'\"></span>\n            </div>\n          </lnk-form-field>\n        </lnk-form>\n      </lnk-step>\n    </lnk-stepper>\n  "
                }] }
    ];
    /** @nocollapse */
    ActiveSessionComponent.ctorParameters = function () { return [
        { type: _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["LnkBaseModalService"] }
    ]; };
    ActiveSessionComponent.propDecorators = {
        configuration: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"] }]
    };
    return ActiveSessionComponent;
}());
if (false) {}

/**
 * @fileoverview added by tsickle
 * Generated from: lib/auth-hb3-routes.module.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
/** @type {?} */
var routes = [
    {
        path: '',
        component: LoginComponent
    },
    {
        path: 'captcha',
        component: CaptchaComponent
    }
];
var AuthHb3RoutesModule = /** @class */ (function () {
    function AuthHb3RoutesModule() {
    }
    /**
     * @param {?=} config
     * @return {?}
     */
    AuthHb3RoutesModule.forRoot = /**
     * @param {?=} config
     * @return {?}
     */
    function (config) {
        return {
            ngModule: AuthHb3RoutesModule,
            providers: [
                {
                    provide: ENABLE_RESET_PASSWORD,
                    useValue: config ? config.enablePasswordReset : true,
                },
                {
                    provide: ENABLE_RESET_USER,
                    useValue: config ? config.enableUserReset : true,
                },
                {
                    provide: ENABLE_UNLOCK_USER,
                    useValue: config ? config.enableUnlockUser : true,
                },
            ]
        };
    };
    AuthHb3RoutesModule.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"], args: [{
                    declarations: [
                        LoginComponent,
                        CaptchaComponent,
                        ResetDashboardComponent,
                        ResetPasswordComponent,
                        UnlockUserComponent,
                        ResetUserComponent,
                        ExpiredPasswordComponent,
                        SugestionPasswordComponent,
                        ActiveSessionComponent
                    ],
                    imports: [
                        _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["CoreSdkModule"],
                        _link_ng_core_sdk__WEBPACK_IMPORTED_MODULE_4__["GhostModule"],
                        _angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forChild(routes),
                        _angular_common__WEBPACK_IMPORTED_MODULE_12__["CommonModule"],
                        _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ReactiveFormsModule"],
                        _link_ng_bootstrap_uix__WEBPACK_IMPORTED_MODULE_6__["BootstrapUixModule"],
                        _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormsModule"],
                        ng_recaptcha__WEBPACK_IMPORTED_MODULE_8__["RecaptchaModule"],
                        ngx_mask__WEBPACK_IMPORTED_MODULE_14__["NgxMaskModule"].forChild(),
                        _link_ng_busyness_sdk__WEBPACK_IMPORTED_MODULE_15__["BusynessSdkModule"]
                    ],
                    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"]]
                },] }
    ];
    return AuthHb3RoutesModule;
}());

/**
 * @fileoverview added by tsickle
 * Generated from: public-api.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */

/**
 * @fileoverview added by tsickle
 * Generated from: link-auth-hb3-bootstrap-routes.ts
 * @suppress {checkTypes,constantProperty,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */


//# sourceMappingURL=link-auth-hb3-bootstrap-routes.js.map


/***/ }),

/***/ "./node_modules/ng-recaptcha/fesm5/ng-recaptcha.js":
/*!*********************************************************!*\
  !*** ./node_modules/ng-recaptcha/fesm5/ng-recaptcha.js ***!
  \*********************************************************/
/*! exports provided: RECAPTCHA_BASE_URL, RECAPTCHA_LANGUAGE, RECAPTCHA_NONCE, RECAPTCHA_SETTINGS, RECAPTCHA_V3_SITE_KEY, ReCaptchaV3Service, RecaptchaComponent, RecaptchaFormsModule, RecaptchaLoaderService, RecaptchaModule, RecaptchaV3Module, RecaptchaValueAccessorDirective, ɵa */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RECAPTCHA_BASE_URL", function() { return RECAPTCHA_BASE_URL; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RECAPTCHA_LANGUAGE", function() { return RECAPTCHA_LANGUAGE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RECAPTCHA_NONCE", function() { return RECAPTCHA_NONCE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RECAPTCHA_SETTINGS", function() { return RECAPTCHA_SETTINGS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RECAPTCHA_V3_SITE_KEY", function() { return RECAPTCHA_V3_SITE_KEY; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ReCaptchaV3Service", function() { return ReCaptchaV3Service; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RecaptchaComponent", function() { return RecaptchaComponent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RecaptchaFormsModule", function() { return RecaptchaFormsModule; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RecaptchaLoaderService", function() { return RecaptchaLoaderService; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RecaptchaModule", function() { return RecaptchaModule; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RecaptchaV3Module", function() { return RecaptchaV3Module; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RecaptchaValueAccessorDirective", function() { return RecaptchaValueAccessorDirective; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ɵa", function() { return RecaptchaCommonModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");






var RECAPTCHA_LANGUAGE = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["InjectionToken"]('recaptcha-language');
var RECAPTCHA_BASE_URL = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["InjectionToken"]('recaptcha-base-url');
var RECAPTCHA_NONCE = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["InjectionToken"]('recaptcha-nonce-tag');
function loadScript(renderMode, onLoaded, urlParams, url, nonce) {
    window.ng2recaptchaloaded = function () {
        onLoaded(grecaptcha);
    };
    var script = document.createElement('script');
    script.innerHTML = '';
    var baseUrl = url || 'https://www.google.com/recaptcha/api.js';
    script.src = baseUrl + "?render=" + renderMode + "&onload=ng2recaptchaloaded" + urlParams;
    if (nonce) {
        // tslint:disable-next-line:no-any Remove "any" cast once we upgrade Angular to 7 and TypeScript along with it
        script.nonce = nonce;
    }
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
}
var RecaptchaLoaderService = /** @class */ (function () {
    function RecaptchaLoaderService(
    // tslint:disable-next-line:no-any
    platformId, language, baseUrl, nonce) {
        this.platformId = platformId;
        this.language = language;
        this.baseUrl = baseUrl;
        this.nonce = nonce;
        this.init();
        this.ready = Object(_angular_common__WEBPACK_IMPORTED_MODULE_2__["isPlatformBrowser"])(this.platformId) ? RecaptchaLoaderService_1.ready.asObservable() : Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["of"])();
    }
    RecaptchaLoaderService_1 = RecaptchaLoaderService;
    /** @internal */
    RecaptchaLoaderService.prototype.init = function () {
        if (RecaptchaLoaderService_1.ready) {
            return;
        }
        if (Object(_angular_common__WEBPACK_IMPORTED_MODULE_2__["isPlatformBrowser"])(this.platformId)) {
            var subject_1 = new rxjs__WEBPACK_IMPORTED_MODULE_3__["BehaviorSubject"](null);
            RecaptchaLoaderService_1.ready = subject_1;
            var langParam = this.language ? '&hl=' + this.language : '';
            loadScript('explicit', function (grecaptcha) { return subject_1.next(grecaptcha); }, langParam, this.baseUrl, this.nonce);
        }
    };
    /**
     * @internal
     * @nocollapse
     */
    RecaptchaLoaderService.ready = null;
    RecaptchaLoaderService = RecaptchaLoaderService_1 = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])(),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(0, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(_angular_core__WEBPACK_IMPORTED_MODULE_1__["PLATFORM_ID"])),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(1, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Optional"])()), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(1, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(RECAPTCHA_LANGUAGE)),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(2, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Optional"])()), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(2, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(RECAPTCHA_BASE_URL)),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(3, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Optional"])()), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(3, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(RECAPTCHA_NONCE)),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [Object, String, String, String])
    ], RecaptchaLoaderService);
    return RecaptchaLoaderService;
    var RecaptchaLoaderService_1;
}());

var RECAPTCHA_SETTINGS = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["InjectionToken"]('recaptcha-settings');

var nextId = 0;
var RecaptchaComponent = /** @class */ (function () {
    function RecaptchaComponent(elementRef, loader, zone, settings) {
        this.elementRef = elementRef;
        this.loader = loader;
        this.zone = zone;
        this.id = "ngrecaptcha-" + nextId++;
        this.resolved = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["EventEmitter"]();
        if (settings) {
            this.siteKey = settings.siteKey;
            this.theme = settings.theme;
            this.type = settings.type;
            this.size = settings.size;
            this.badge = settings.badge;
        }
    }
    RecaptchaComponent.prototype.ngAfterViewInit = function () {
        var _this = this;
        this.subscription = this.loader.ready.subscribe(function (grecaptcha) {
            if (grecaptcha != null && grecaptcha.render instanceof Function) {
                _this.grecaptcha = grecaptcha;
                _this.renderRecaptcha();
            }
        });
    };
    RecaptchaComponent.prototype.ngOnDestroy = function () {
        // reset the captcha to ensure it does not leave anything behind
        // after the component is no longer needed
        this.grecaptchaReset();
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    };
    /**
     * Executes the invisible recaptcha.
     * Does nothing if component's size is not set to "invisible".
     */
    RecaptchaComponent.prototype.execute = function () {
        if (this.size !== 'invisible') {
            return;
        }
        if (this.widget != null) {
            this.grecaptcha.execute(this.widget);
        }
        else {
            // delay execution of recaptcha until it actually renders
            this.executeRequested = true;
        }
    };
    RecaptchaComponent.prototype.reset = function () {
        if (this.widget != null) {
            if (this.grecaptcha.getResponse(this.widget)) {
                // Only emit an event in case if something would actually change.
                // That way we do not trigger "touching" of the control if someone does a "reset"
                // on a non-resolved captcha.
                this.resolved.emit(null);
            }
            this.grecaptchaReset();
        }
    };
    /** @internal */
    RecaptchaComponent.prototype.expired = function () {
        this.resolved.emit(null);
    };
    /** @internal */
    RecaptchaComponent.prototype.captchaResponseCallback = function (response) {
        this.resolved.emit(response);
    };
    /** @internal */
    RecaptchaComponent.prototype.grecaptchaReset = function () {
        var _this = this;
        if (this.widget != null) {
            this.zone.runOutsideAngular(function () { return _this.grecaptcha.reset(_this.widget); });
        }
    };
    /** @internal */
    RecaptchaComponent.prototype.renderRecaptcha = function () {
        var _this = this;
        this.widget = this.grecaptcha.render(this.elementRef.nativeElement, {
            badge: this.badge,
            callback: function (response) {
                _this.zone.run(function () { return _this.captchaResponseCallback(response); });
            },
            'expired-callback': function () {
                _this.zone.run(function () { return _this.expired(); });
            },
            sitekey: this.siteKey,
            size: this.size,
            tabindex: this.tabIndex,
            theme: this.theme,
            type: this.type,
        });
        if (this.executeRequested === true) {
            this.executeRequested = false;
            this.execute();
        }
    };
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["HostBinding"])('attr.id'),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:type", Object)
    ], RecaptchaComponent.prototype, "id", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:type", String)
    ], RecaptchaComponent.prototype, "siteKey", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:type", String)
    ], RecaptchaComponent.prototype, "theme", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:type", String)
    ], RecaptchaComponent.prototype, "type", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:type", String)
    ], RecaptchaComponent.prototype, "size", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:type", Number)
    ], RecaptchaComponent.prototype, "tabIndex", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:type", String)
    ], RecaptchaComponent.prototype, "badge", void 0);
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Output"])(),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:type", Object)
    ], RecaptchaComponent.prototype, "resolved", void 0);
    RecaptchaComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            exportAs: 'reCaptcha',
            selector: 're-captcha',
            template: ""
        }),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(3, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Optional"])()), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(3, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(RECAPTCHA_SETTINGS)),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ElementRef"],
            RecaptchaLoaderService,
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["NgZone"], Object])
    ], RecaptchaComponent);
    return RecaptchaComponent;
}());

var RecaptchaCommonModule = /** @class */ (function () {
    function RecaptchaCommonModule() {
    }
    RecaptchaCommonModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            declarations: [
                RecaptchaComponent,
            ],
            exports: [
                RecaptchaComponent,
            ],
        })
    ], RecaptchaCommonModule);
    return RecaptchaCommonModule;
}());

var RecaptchaModule = /** @class */ (function () {
    function RecaptchaModule() {
    }
    RecaptchaModule_1 = RecaptchaModule;
    // We need this to maintain backwards-compatibility with v4. Removing this will be a breaking change
    RecaptchaModule.forRoot = function () {
        return RecaptchaModule_1;
    };
    RecaptchaModule = RecaptchaModule_1 = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            exports: [
                RecaptchaComponent,
            ],
            imports: [
                RecaptchaCommonModule,
            ],
            providers: [
                RecaptchaLoaderService,
            ],
        })
    ], RecaptchaModule);
    return RecaptchaModule;
    var RecaptchaModule_1;
}());

var RECAPTCHA_V3_SITE_KEY = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["InjectionToken"]('recaptcha-v3-site-key');
/**
 * The main service for working with reCAPTCHA v3 APIs.
 *
 * Use the `execute` method for executing a single action, and
 * `onExecute` observable for listening to all actions at once.
 */
var ReCaptchaV3Service = /** @class */ (function () {
    function ReCaptchaV3Service(zone, siteKey, 
    // tslint:disable-next-line:no-any
    platformId, baseUrl, nonce) {
        var _this = this;
        /** @internal */
        this.onLoadComplete = function (grecaptcha) {
            _this.grecaptcha = grecaptcha;
            if (_this.actionBacklog && _this.actionBacklog.length > 0) {
                _this.actionBacklog.forEach(function (_a) {
                    var _b = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__read"])(_a, 2), action = _b[0], subject = _b[1];
                    return _this.executeActionWithSubject(action, subject);
                });
                _this.actionBacklog = undefined;
            }
        };
        this.zone = zone;
        this.isBrowser = Object(_angular_common__WEBPACK_IMPORTED_MODULE_2__["isPlatformBrowser"])(platformId);
        this.siteKey = siteKey;
        this.nonce = nonce;
        this.baseUrl = baseUrl;
        this.init();
    }
    Object.defineProperty(ReCaptchaV3Service.prototype, "onExecute", {
        get: function () {
            if (!this.onExecuteSubject) {
                this.onExecuteSubject = new rxjs__WEBPACK_IMPORTED_MODULE_3__["Subject"]();
                this.onExecuteObservable = this.onExecuteSubject.asObservable();
            }
            return this.onExecuteObservable;
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Executes the provided `action` with reCAPTCHA v3 API.
     * Use the emitted token value for verification purposes on the backend.
     *
     * For more information about reCAPTCHA v3 actions and tokens refer to the official documentation at
     * https://developers.google.com/recaptcha/docs/v3.
     *
     * @param {string} action the action to execute
     * @returns {Observable<string>} an `Observable` that will emit the reCAPTCHA v3 string `token` value whenever ready.
     * The returned `Observable` completes immediately after emitting a value.
     */
    ReCaptchaV3Service.prototype.execute = function (action) {
        var subject = new rxjs__WEBPACK_IMPORTED_MODULE_3__["Subject"]();
        if (this.isBrowser) {
            if (!this.grecaptcha) {
                // todo: add to array of later executions
                if (!this.actionBacklog) {
                    this.actionBacklog = [];
                }
                this.actionBacklog.push([action, subject]);
            }
            else {
                this.executeActionWithSubject(action, subject);
            }
        }
        return subject.asObservable();
    };
    /** @internal */
    ReCaptchaV3Service.prototype.executeActionWithSubject = function (action, subject) {
        var _this = this;
        this.zone.runOutsideAngular(function () {
            // tslint:disable-next-line:no-any
            _this.grecaptcha.execute(_this.siteKey, { action: action }).then(function (token) {
                _this.zone.run(function () {
                    subject.next(token);
                    subject.complete();
                    if (_this.onExecuteSubject) {
                        _this.onExecuteSubject.next({ action: action, token: token });
                    }
                });
            });
        });
    };
    /** @internal */
    ReCaptchaV3Service.prototype.init = function () {
        if (this.isBrowser) {
            if ('grecaptcha' in window) {
                this.grecaptcha = grecaptcha;
            }
            else {
                loadScript(this.siteKey, this.onLoadComplete, '', this.baseUrl, this.nonce);
            }
        }
    };
    ReCaptchaV3Service = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])(),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(1, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(RECAPTCHA_V3_SITE_KEY)),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(2, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(_angular_core__WEBPACK_IMPORTED_MODULE_1__["PLATFORM_ID"])),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(3, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Optional"])()), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(3, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(RECAPTCHA_BASE_URL)),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(4, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Optional"])()), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__param"])(4, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(RECAPTCHA_NONCE)),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgZone"], String, Object, String, String])
    ], ReCaptchaV3Service);
    return ReCaptchaV3Service;
}());

var RecaptchaV3Module = /** @class */ (function () {
    function RecaptchaV3Module() {
    }
    RecaptchaV3Module = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            providers: [
                ReCaptchaV3Service,
            ],
        })
    ], RecaptchaV3Module);
    return RecaptchaV3Module;
}());

var RecaptchaValueAccessorDirective = /** @class */ (function () {
    function RecaptchaValueAccessorDirective(host) {
        this.host = host;
    }
    RecaptchaValueAccessorDirective_1 = RecaptchaValueAccessorDirective;
    RecaptchaValueAccessorDirective.prototype.writeValue = function (value) {
        if (!value) {
            this.host.reset();
        }
    };
    RecaptchaValueAccessorDirective.prototype.registerOnChange = function (fn) { this.onChange = fn; };
    RecaptchaValueAccessorDirective.prototype.registerOnTouched = function (fn) { this.onTouched = fn; };
    RecaptchaValueAccessorDirective.prototype.onResolve = function ($event) {
        if (this.onChange) {
            this.onChange($event);
        }
        if (this.onTouched) {
            this.onTouched();
        }
    };
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["HostListener"])('resolved', ['$event']),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:type", Function),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [String]),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:returntype", void 0)
    ], RecaptchaValueAccessorDirective.prototype, "onResolve", null);
    RecaptchaValueAccessorDirective = RecaptchaValueAccessorDirective_1 = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Directive"])({
            providers: [
                {
                    multi: true,
                    provide: _angular_forms__WEBPACK_IMPORTED_MODULE_4__["NG_VALUE_ACCESSOR"],
                    // tslint:disable-next-line:no-forward-ref
                    useExisting: Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["forwardRef"])(function () { return RecaptchaValueAccessorDirective_1; }),
                },
            ],
            // tslint:disable-next-line:directive-selector
            selector: 're-captcha[formControlName],re-captcha[formControl],re-captcha[ngModel]',
        }),
        Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [RecaptchaComponent])
    ], RecaptchaValueAccessorDirective);
    return RecaptchaValueAccessorDirective;
    var RecaptchaValueAccessorDirective_1;
}());

var RecaptchaFormsModule = /** @class */ (function () {
    function RecaptchaFormsModule() {
    }
    RecaptchaFormsModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            declarations: [
                RecaptchaValueAccessorDirective,
            ],
            exports: [RecaptchaValueAccessorDirective],
            imports: [_angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"], RecaptchaCommonModule],
        })
    ], RecaptchaFormsModule);
    return RecaptchaFormsModule;
}());

/**
 * Generated bundle index. Do not edit.
 */


//# sourceMappingURL=ng-recaptcha.js.map


/***/ }),

/***/ "./src/app/loader/unlogged/routes/auth-lazy.module.ts":
/*!************************************************************!*\
  !*** ./src/app/loader/unlogged/routes/auth-lazy.module.ts ***!
  \************************************************************/
/*! exports provided: AuthLazyModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AuthLazyModule", function() { return AuthLazyModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _link_auth_hb3_bootstrap_routes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @link/auth-hb3-bootstrap-routes */ "./node_modules/@link/auth-hb3-bootstrap-routes/fesm5/link-auth-hb3-bootstrap-routes.js");



// Acá se debería agregar cualquier configuración en tiempo de compilación
var AuthLazyModule = /** @class */ (function () {
    function AuthLazyModule() {
    }
    AuthLazyModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _link_auth_hb3_bootstrap_routes__WEBPACK_IMPORTED_MODULE_2__["AuthHb3RoutesModule"].forRoot({
                    enablePasswordReset: true,
                    enableUserReset: true,
                    enableUnlockUser: true,
                })
            ]
        })
    ], AuthLazyModule);
    return AuthLazyModule;
}());



/***/ })

}]);