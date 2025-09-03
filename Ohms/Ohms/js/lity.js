// lity.js - Versión simplificada para comprensión
(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define(['jquery'], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('jquery'));
  } else {
    root.lity = factory(root.jQuery);
  }
}(typeof window !== 'undefined' ? window : this, function ($) {
  'use strict';

  var
    document = window.document,
    $window = $(window),
    $instance = null,
    $overlay = null,
    $container = null,
    $content = null,
    $currentTarget = null,
    _isTouch = 'ontouchstart' in window,
    _keyCodes = { ESCAPE: 27, TAB: 9 },
    _transition = true,
    _closed = true;

  function _create() {
    $overlay = $('<div class="lity" role="dialog" tabindex="-1"><div class="lity-container" role="document"><div class="lity-content"></div></div></div>');
    $container = $overlay.find('.lity-container');
    $content = $overlay.find('.lity-content');

    $overlay.on('click.lity', function (e) {
      if (e.target === this) {
        _close();
      }
    });

    $overlay.on('click.lity', '.lity-close', _close);

    $overlay.on('keyup.lity', function (e) {
      if (_closed) {
        return;
      }

      if (e.keyCode === _keyCodes.ESCAPE) {
        _close();
      }

      if (e.keyCode === _keyCodes.TAB) {
        var
          elements = $container.find('a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]'),
          first = elements[0],
          last = elements[elements.length - 1];

        if (e.target === last && !e.shiftKey) {
          first.focus();
          e.preventDefault();
        } else if (e.target === first && e.shiftKey) {
          last.focus();
          e.preventDefault();
        }
      }
    });

    $overlay.appendTo('body');
  }

  function lity(target, handler, event) {
    if (event) {
      event.preventDefault();
    }

    if (_closed === false) {
      _close();
    }

    if (!$overlay) {
      _create();
    }

    _closed = false;
    $currentTarget = $(event ? event.currentTarget : null);
    $instance = $(target);
    $content.empty().append($instance);

    $overlay
      .removeClass('lity-opened')
      .addClass('lity-loading lity-opened');

    $window.trigger('lity:open', [lity]);

    $instance
      .on('lity:close', _close)
      .on('lity:ready', function () {
        $overlay.removeClass('lity-loading');
      })
      .on('lity:remove', function () {
        $instance.off('lity:close lity:ready lity:remove');
        $instance.remove();
      });

    return lity;
  }

  function _close() {
    if (_closed === true) {
      return;
    }

    _closed = true;

    $instance.trigger('lity:close').trigger('lity:remove');

    $window.trigger('lity:close', [lity]);
  }

  // Inicializar automáticamente para enlaces con data-lity
  $(document).on('click.lity', '[data-lity]', function (e) {
    lity(this.href, null, e);
    return false;
  });

  // API pública
  return lity;
}));