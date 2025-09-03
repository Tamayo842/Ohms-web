// jquery.notifyBar.js - Versión simplificada
(function($) {
  $.notifyBar = function(options) {
    var settings = $.extend({
      html: "Este es un mensaje de notificación.",
      delay: 3000,
      animationSpeed: "normal",
      close: false,
      cls: null, // "success", "error", "info"
      position: "top" // "top" or "bottom"
    }, options);

    var $bar = $('#notifyBar');
    if ($bar.length === 0) {
      $bar = $('<div id="notifyBar" class="notifybar"></div>');
      if (settings.position === "bottom") {
        $bar.css({ bottom: 0, top: 'auto' });
      }
      $bar.appendTo('body');
    }

    if (settings.cls) {
      $bar.removeClass('notifybar-success notifybar-error notifybar-info').addClass('notifybar-' + settings.cls);
    }

    $bar.html(settings.html);

    if (settings.close) {
      $bar.append('<span class="notifybar-close">✕</span>');
      $bar.find('.notifybar-close').on('click', function() {
        $.notifyBar.close();
      });
    }

    $bar.fadeIn(settings.animationSpeed);

    if (settings.delay > 0) {
      setTimeout(function() {
        $.notifyBar.close();
      }, settings.delay);
    }
  };

  $.notifyBar.close = function() {
    $('#notifyBar').fadeOut('fast', function() {
      $(this).remove();
    });
  };
})(jQuery);