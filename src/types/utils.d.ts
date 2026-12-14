/**
 * Code derived from reactstrap (https://github.com/reactstrap/reactstrap)
 * Version: v9.2.3
 * Licensed under the MIT License. See LICENSE-reactstrap for the full
 * copyright notice and license text.
 * Modifications: none
 */

export interface CSSModule {
  [className: string]: string;
}

export type setGlobalCssModule = (cssModule: CSSModule) => void;
