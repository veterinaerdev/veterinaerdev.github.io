$(function() {
  function compareImages() {
    var dfds = [];

    // Apply to images with different sized sources
    $('img').each(function(i, elm) {
      var origImg = new Image();
      var dfd = new jQuery.Deferred();

      dfds.push(dfd);


      origImg.onload = function() {
        var img = this;

        if (origImg.height != img.height || origImg.width != img.width) {
          $(img).wrap('<a class="lightbox" href="'+ img.src +'"></a>');
        }
        dfd.resolve();
      }.bind(elm);

      origImg.src = elm.src;
    });

    return dfds;
  }

  $.when.apply($, compareImages()).then(function() {
    $( 'a.lightbox' ).imageLightbox({
      onStart:   function() { overlayOn(); },
      onEnd:     function() { overlayOff(); captionOff(); },
      onLoadStart: function() { captionOff(); },
      onLoadEnd:   function() { captionOn(); }
    });

  });

  // OVERLAY
  function overlayOn() {
    $( '<div id="imagelightbox-overlay"></div>' ).appendTo( 'body' );
  }

  function overlayOff() {
    $( '#imagelightbox-overlay' ).remove();
  }

  // CLOSE BUTTON
  function closeButtonOn( instance ) {
    $( '<button type="button" id="imagelightbox-close" title="Close"></button>' ).appendTo( 'body' ).on( 'click touchend', function(){ $( this ).remove(); instance.quitImageLightbox(); return false; });
  }

  function closeButtonOff() {
    $( '#imagelightbox-close' ).remove();
  }

  // CAPTION
  function captionOn() {
    var description = $( 'a[href="' + $( '#imagelightbox' ).attr( 'src' ) + '"] img' ).attr( 'alt' );
    if( description.length > 0 )
      $( '<div id="imagelightbox-caption">' + description + '</div>' ).appendTo( 'body' );
  }

  function captionOff() {
    $( '#imagelightbox-caption' ).remove();
  }
});