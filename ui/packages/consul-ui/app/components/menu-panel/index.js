/**
 * Copyright (c) HashiCorp, Inc.
 * SPDX-License-Identifier: BUSL-1.1
 */

import Component from '@glimmer/component';
import { inject as service } from '@ember/service';
import { next } from '@ember/runloop';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

import Slotted from 'block-slots';

export default class MenuPanelComponent extends Component.extend(Slotted) {
  @service dom;

  @tracked isConfirmation = false;

  @action
  connect($el) {
    next(() => {
      if (!this.isDestroyed) {
        // if theres only a single choice in the menu and it doesn't have an
        // immediate button/link/label to click then it will be a
        // confirmation/informed action
        const isConfirmationMenu = this.dom.element(
          'li:only-child > [role="menu"]:first-child',
          $el
        );
        this.isConfirmation = typeof isConfirmationMenu !== 'undefined';
      }
    });
  }

  @action
  change(e) {
    // not being used
  }
}
