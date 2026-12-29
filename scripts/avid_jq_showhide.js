$(document).ready(function(){

	//Don't do anything unless there are more than two procedures
	if ($(".Infinitive").length > 2) {
		//if there are . . .
		
		//first add a "Toggle All" div before the first Infinitive
		$(".Infinitive:first").before("<div class='ToggleAll'><input class='ShowAll' type='button' value='Show All' /><input class='HideAll' type='button' value='Hide All' />");
			//for now, give this div and its contents some styling using code - REPLACE IN DUE COURSE WITH CSS IN STYLE SHEET
			$(".ToggleAll").css({ 'margin-top' : '15px' });
			$(".ShowAll").css({'background-color' : '#cecece', 'border' : '1px solid black', 'font-size' : '10px', 'cursor' : 'pointer', 'padding' : '3px' });
			$(".HideAll").css({'background-color' : '#cecece', 'border' : '1px solid black', 'font-size' : '10px', 'margin-left' : '10px', 'padding' : '3px'  });
		
		var i=0;
		var className="";
		//iterate through all infinitives
		$(".Infinitive").each(function(i){
			i++;
			// give 'em each a unique id, proc1, proc2, etc.
			$(this).attr("id", function() { return "proc" + i; });
			//do some basic styling
			$(this).css({ 'background-image' : 'url("images/showhide_plus.gif")', 'background-repeat' : 'no-repeat', 'background-position' : '0px 8px', 'text-indent' : '12px', 'cursor' : 'pointer', 'padding' : '5px 0px'});
		
		//grab all the divs up to the next Infinitive, Text, or RelatedTopics element (should be all divs that are part of THAT procedure)
		$(this).nextAll("div, table").each(function(){
			var procTemp = new Array();
			if ($(this).hasClass("Infinitive")||$(this).hasClass("Text")||$(this).hasClass("RelatedTopics")){
				return false;
			} else {
				procTemp.push($(this));
			}
		//wrap all the procedure divs in their own special div that we can manipulate
		className="proc" + i;
		$(procTemp).wrap("<div class='" + className + "'></div>");
		// and hide them to start with
		$("." + className).css("display","none");

		}); // end of the proc divs loop

		}); // end of the Infinitives iteration

		// toggle show/hide of appropriate proc divs when the Infinitive is clicked
		$(".Infinitive").click(function() {
			var divsToToggle = $(this).attr("id");
			if ($(this).next().css("display") == 'none') {
				$(this).css({backgroundImage:"url('images/showhide_minus.gif')"});
				$(this).css("margin-left","5px");
				$("." + divsToToggle).css({'margin-left' : '5px', 'display' : 'block'});
			}
			else
			{
				$(this).css({backgroundImage:"url('images/showhide_plus.gif')"});
				$(this).css("margin-left","0px");
				$("." + divsToToggle).css({'margin-left' : '0px', 'display' : 'none'});
			}
		});
		
		// show or hide all proc divs at once
		$(".ShowAll").click(function() {
			$("div[class^='proc']").css("display","block");
			$(".Infinitive").css("background-image", "url('images/showhide_minus.gif')");
			$("div[class^='proc'], .Infinitive").css("margin-left","5px");
		});
		$(".HideAll").click(function() {
			$("div[class^='proc']").css("display","none");
			$(".Infinitive").css("background-image", "url('images/showhide_plus.gif')");
			$("div[class^='proc'], .Infinitive").css("margin-left","0px");
		});
			

	}

	if ($(".SectionHead").length > 2) {
		//if there is . . .
		
		//first add a "Toggle All" div before the first Infinitive
		$(".SectionHead:first").before("<div class='ToggleAll'><input class='ShowAll' type='button' value='Show All' /><input class='HideAll' type='button' value='Hide All' />");
			//for now, give this div and its contents some styling using code - REPLACE IN DUE COURSE WITH CSS IN STYLE SHEET
			$(".ToggleAll").css({ 'margin-top' : '15px' });
			$(".ShowAll").css({'background-color' : '#cecece', 'border' : '1px solid black', 'font-size' : '10px', 'cursor' : 'pointer', 'padding' : '3px' });
			$(".HideAll").css({'background-color' : '#cecece', 'border' : '1px solid black', 'font-size' : '10px', 'margin-left' : '10px', 'padding' : '3px'  });
		
		var i=0;
		var className="";
		//iterate through all section titles
		$(".SectionHead").each(function(i){
			i++;
			// give 'em each a unique id, sec1, sec2, etc.
			$(this).attr("id", function() { return "sec" + i; });
			//do some basic styling
			$(this).css({ 'background-image' : 'url("images/showhide_plus.gif")', 'background-repeat' : 'no-repeat', 'background-position' : '0px 9px', 'text-indent' : '12px', 'cursor' : 'pointer', 'padding' : '5px 0px'});
		
		//grab all the divs and tables up to the next SectionHead or RelatedTopics element (should be all divs that are part of THAT section)
		$(this).nextAll("div, table").each(function(){
			var secTemp = new Array();
			if ($(this).hasClass("SectionHead")||$(this).hasClass("RelatedTopics")){
				return false;
			} else {
				secTemp.push($(this));
			}
		//wrap all the procedure divs in their own special div that we can manipulate
		className="sec" + i;
		$(secTemp).wrap("<div class='" + className + "'></div>");
		// and hide them to start with
		$("." + className).css("display","none");

		}); // end of the proc divs loop

		}); // end of the Infinitives iteration

		// toggle show/hide of appropriate sec divs when the SectionHead is clicked
		$(".SectionHead").click(function() {
			var divsToToggle = $(this).attr("id");
			if ($(this).next().css("display") == 'none') {
				$(this).css({backgroundImage:"url('images/showhide_minus.gif')"});
				$(this).css("margin-left","5px");
				$("." + divsToToggle).css({'margin-left' : '5px', 'display' : 'block'});
			}
			else
			{
				$(this).css({backgroundImage:"url('images/showhide_plus.gif')"});
				$(this).css("margin-left","0px");
				$("." + divsToToggle).css({'margin-left' : '0px', 'display' : 'none'});
			}
		});
		
		// show or hide all proc divs at once
		$(".ShowAll").click(function() {
			$("div[class^='sec']").css("display","block");
			$(".SectionHead").css("background-image", "url('images/showhide_minus.gif')");
			$("div[class^='sec'], .SectionHead").css("margin-left","5px");
		});
		$(".HideAll").click(function() {
			$("div[class^='sec']").css("display","none");
			$(".SectionHead").css("background-image", "url('images/showhide_plus.gif')");
			$("div[class^='sec'], .SectionHead").css("margin-left","0px");
		});
	}

});