jQuery(document).ready(function($) {


    /*======= Skillset *=======*/
    
    $('.level-bar-inner').css('width', '0');
    
    /* jQuery 3 runs ready handlers after the page may have loaded */
    var whenLoaded = document.readyState === 'complete' ?
        function(fn) { fn(); } :
        function(fn) { $(window).on('load', fn); };

    whenLoaded(function() {

        $('.level-bar-inner').each(function() {
        
            var itemWidth = $(this).data('level');
            
            $(this).animate({
                width: itemWidth
            }, 800);
            
        });

    });
    
    /* Bootstrap Tooltip for Skillset */
    $('.level-label').tooltip();


});