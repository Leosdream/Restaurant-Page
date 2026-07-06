/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/images.jpeg"
/*!*************************!*\
  !*** ./src/images.jpeg ***!
  \*************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "038cfd963dd3f7515e30.jpeg";

/***/ },

/***/ "./src/aboutTab.js"
/*!*************************!*\
  !*** ./src/aboutTab.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.js */ \"./src/index.js\");\n\nfunction createPageAbout(){\nconst leo=document.createElement(\"div\")\nleo.textContent=\"Email: res@mail.com\";\n_index_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].appendChild(leo);}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createPageAbout);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvYWJvdXRUYWIuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBaUM7QUFDakM7QUFDQTtBQUNBO0FBQ0EsaURBQU87O0FBRVAsaUVBQWUsZUFBZSIsInNvdXJjZXMiOlsid2VicGFjazovL3Jlc3RhdXJhbnQtcGFnZS8uL3NyYy9hYm91dFRhYi5qcz9jYjZmIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBjb250ZW50IGZyb20gXCIuL2luZGV4LmpzXCI7XG5mdW5jdGlvbiBjcmVhdGVQYWdlQWJvdXQoKXtcbmNvbnN0IGxlbz1kb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG5sZW8udGV4dENvbnRlbnQ9XCJFbWFpbDogcmVzQG1haWwuY29tXCI7XG5jb250ZW50LmFwcGVuZENoaWxkKGxlbyk7fVxuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVQYWdlQWJvdXQ7Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/aboutTab.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _images_jpeg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images.jpeg */ \"./src/images.jpeg\");\n/* harmony import */ var _menuTab_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menuTab.js */ \"./src/menuTab.js\");\n/* harmony import */ var _aboutTab_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./aboutTab.js */ \"./src/aboutTab.js\");\n\n\n\n\nconst content = document.querySelector(\"#content\");\n\nfunction createPageHome(){\nconst image = document.createElement(\"img\");\nimage.src = _images_jpeg__WEBPACK_IMPORTED_MODULE_0__;\nconst title= document.createElement(\"h1\")\ntitle.textContent=\"Welcome to The Golden Palette\";\nconst p1= document.createElement(\"p\");\np1.textContent=\"At The Golden Palette, we believe that dining is not merely an act of consumption—it is a sensory journey. Nestled in the heart of the culinary district, our kitchen blends time-honored traditional techniques with cutting-edge modern culinary artistry. Every single ingredient that enters our kitchen is sourced locally from sustainable organic farms, ensuring a farm-to-table freshness that transforms simple meals into unforgettable masterpieces. \";\nconst p2= document.createElement(\"p\");\np2.textContent= \"Whether you are looking for an intimate candlelit dinner or celebrating a momentous milestone with loved ones, our doors are open to provide an atmosphere of uncompromised luxury and warm hospitality. Join us, and discover where passion meets the plate.\";\ncontent.appendChild(title);\ncontent.appendChild(image);\ncontent.appendChild(p1);\ncontent.appendChild(p2);}\n\nconst menu=document.querySelector(\"#menu\")\nmenu.addEventListener(\"click\", function (e) {\n    // e.target.disabled = true;\n  content.innerHTML = \"\";\n  (0,_menuTab_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n});\n\nconst home=document.querySelector(\"#home\")\nhome.addEventListener(\"click\", function (e) {\n  // e.target.disabled = true;\ncontent.innerHTML = \"\";\ncreatePageHome();});\n\nconst about=document.querySelector(\"#about\")\nabout.addEventListener(\"click\", function (e) {\n  // e.target.disabled = true;\ncontent.innerHTML = \"\";\n(0,_aboutTab_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();});\n\n\ncreatePageHome();\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (content);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFxQztBQUNLO0FBQ0U7O0FBRTVDOztBQUVBO0FBQ0E7QUFDQSxZQUFZLHlDQUFRO0FBQ3BCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsRUFBRSx1REFBYztBQUNoQixDQUFDOztBQUVEO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esa0JBQWtCOztBQUVsQjtBQUNBO0FBQ0E7QUFDQTtBQUNBLHdEQUFlLElBQUk7OztBQUduQjs7QUFFQSxpRUFBZSxPQUFPIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdGF1cmFudC1wYWdlLy4vc3JjL2luZGV4LmpzPzU3NmEiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGltYWdlUmVzIGZyb20gXCIuL2ltYWdlcy5qcGVnXCI7XG5pbXBvcnQgY3JlYXRlUGFnZU1lbnUgZnJvbSBcIi4vbWVudVRhYi5qc1wiO1xuaW1wb3J0IGNyZWF0ZVBhZ2VBYm91dCBmcm9tIFwiLi9hYm91dFRhYi5qc1wiO1xuXG5jb25zdCBjb250ZW50ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNjb250ZW50XCIpO1xuXG5mdW5jdGlvbiBjcmVhdGVQYWdlSG9tZSgpe1xuY29uc3QgaW1hZ2UgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaW1nXCIpO1xuaW1hZ2Uuc3JjID0gaW1hZ2VSZXM7XG5jb25zdCB0aXRsZT0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpXG50aXRsZS50ZXh0Q29udGVudD1cIldlbGNvbWUgdG8gVGhlIEdvbGRlbiBQYWxldHRlXCI7XG5jb25zdCBwMT0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG5wMS50ZXh0Q29udGVudD1cIkF0IFRoZSBHb2xkZW4gUGFsZXR0ZSwgd2UgYmVsaWV2ZSB0aGF0IGRpbmluZyBpcyBub3QgbWVyZWx5IGFuIGFjdCBvZiBjb25zdW1wdGlvbuKAlGl0IGlzIGEgc2Vuc29yeSBqb3VybmV5LiBOZXN0bGVkIGluIHRoZSBoZWFydCBvZiB0aGUgY3VsaW5hcnkgZGlzdHJpY3QsIG91ciBraXRjaGVuIGJsZW5kcyB0aW1lLWhvbm9yZWQgdHJhZGl0aW9uYWwgdGVjaG5pcXVlcyB3aXRoIGN1dHRpbmctZWRnZSBtb2Rlcm4gY3VsaW5hcnkgYXJ0aXN0cnkuIEV2ZXJ5IHNpbmdsZSBpbmdyZWRpZW50IHRoYXQgZW50ZXJzIG91ciBraXRjaGVuIGlzIHNvdXJjZWQgbG9jYWxseSBmcm9tIHN1c3RhaW5hYmxlIG9yZ2FuaWMgZmFybXMsIGVuc3VyaW5nIGEgZmFybS10by10YWJsZSBmcmVzaG5lc3MgdGhhdCB0cmFuc2Zvcm1zIHNpbXBsZSBtZWFscyBpbnRvIHVuZm9yZ2V0dGFibGUgbWFzdGVycGllY2VzLiBcIjtcbmNvbnN0IHAyPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbnAyLnRleHRDb250ZW50PSBcIldoZXRoZXIgeW91IGFyZSBsb29raW5nIGZvciBhbiBpbnRpbWF0ZSBjYW5kbGVsaXQgZGlubmVyIG9yIGNlbGVicmF0aW5nIGEgbW9tZW50b3VzIG1pbGVzdG9uZSB3aXRoIGxvdmVkIG9uZXMsIG91ciBkb29ycyBhcmUgb3BlbiB0byBwcm92aWRlIGFuIGF0bW9zcGhlcmUgb2YgdW5jb21wcm9taXNlZCBsdXh1cnkgYW5kIHdhcm0gaG9zcGl0YWxpdHkuIEpvaW4gdXMsIGFuZCBkaXNjb3ZlciB3aGVyZSBwYXNzaW9uIG1lZXRzIHRoZSBwbGF0ZS5cIjtcbmNvbnRlbnQuYXBwZW5kQ2hpbGQodGl0bGUpO1xuY29udGVudC5hcHBlbmRDaGlsZChpbWFnZSk7XG5jb250ZW50LmFwcGVuZENoaWxkKHAxKTtcbmNvbnRlbnQuYXBwZW5kQ2hpbGQocDIpO31cblxuY29uc3QgbWVudT1kb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI21lbnVcIilcbm1lbnUuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGZ1bmN0aW9uIChlKSB7XG4gICAgLy8gZS50YXJnZXQuZGlzYWJsZWQgPSB0cnVlO1xuICBjb250ZW50LmlubmVySFRNTCA9IFwiXCI7XG4gIGNyZWF0ZVBhZ2VNZW51KCk7XG59KTtcblxuY29uc3QgaG9tZT1kb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2hvbWVcIilcbmhvbWUuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGZ1bmN0aW9uIChlKSB7XG4gIC8vIGUudGFyZ2V0LmRpc2FibGVkID0gdHJ1ZTtcbmNvbnRlbnQuaW5uZXJIVE1MID0gXCJcIjtcbmNyZWF0ZVBhZ2VIb21lKCk7fSk7XG5cbmNvbnN0IGFib3V0PWRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjYWJvdXRcIilcbmFib3V0LmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBmdW5jdGlvbiAoZSkge1xuICAvLyBlLnRhcmdldC5kaXNhYmxlZCA9IHRydWU7XG5jb250ZW50LmlubmVySFRNTCA9IFwiXCI7XG5jcmVhdGVQYWdlQWJvdXQoKTt9KTtcblxuXG5jcmVhdGVQYWdlSG9tZSgpO1xuXG5leHBvcnQgZGVmYXVsdCBjb250ZW50OyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/menuTab.js"
/*!************************!*\
  !*** ./src/menuTab.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.js */ \"./src/index.js\");\n\nfunction createPageMenu(){\nconst leo=document.createElement(\"div\")\nleo.textContent=\"menu\";\n_index_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].appendChild(leo);}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createPageMenu);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbWVudVRhYi5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUFpQztBQUNqQztBQUNBO0FBQ0E7QUFDQSxpREFBTzs7QUFFUCxpRUFBZSxjQUFjIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdGF1cmFudC1wYWdlLy4vc3JjL21lbnVUYWIuanM/MzlmMyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgY29udGVudCBmcm9tIFwiLi9pbmRleC5qc1wiO1xuZnVuY3Rpb24gY3JlYXRlUGFnZU1lbnUoKXtcbmNvbnN0IGxlbz1kb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG5sZW8udGV4dENvbnRlbnQ9XCJtZW51XCI7XG5jb250ZW50LmFwcGVuZENoaWxkKGxlbyk7fVxuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVQYWdlTWVudTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/menuTab.js\n\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		const document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript?.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					let i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;