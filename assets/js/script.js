/*
===============
    Toogler
===============
*/

$(function(){
    $('button.navbar-toggler').on('click',function(){
        $(this).addClass('animated tada').one('animationend webkitAnimationEnd oAnimationEnd MSAnimationEnd mozAnimationEnd',function(){
            $(this).removeClass('animated tada');
        });
    });
});

/*
===============
    Product
===============
*/

// Reemplaza "manifestación/productos.js" con la ruta correcta si cambiaste de carpeta
// Asegúrate que la variable `products` esté definida en productos.js

let cart = [];
let product = [];

// Verifica si ya existen productos en localStorage
if (!window.localStorage.getItem('product')) {
    window.localStorage.setItem('product', JSON.stringify(products));
}

product = JSON.parse(window.localStorage.getItem('product'));

// Recuperar carrito del localStorage
if (window.localStorage.getItem('cart')) {
    cart = JSON.parse(window.localStorage.getItem('cart'));
    let cartTotal = cart.reduce((acc, item) => acc + parseInt(item.quantity), 0);
    $('#numItem').html(cartTotal);
}

// Mostrar productos
if (product.length != 0) {
  product.forEach(element => {
    var large = `
      <div class="col-lg-3 col-sm-6 mb-4">
        <div class="card shadow-sm border-0 rounded h-100">
          <div class="position-relative overflow-hidden rounded-top" style="height:200px;">
            <img src="${element.photo || element.URL}" alt="${element.name}" class="w-100 h-100" style="object-fit: cover; transition: transform 0.3s;">
            <div class="position-absolute top-0 start-0 bg-warning text-white px-2 py-1 small fw-bold text-uppercase">${element.tag}</div>
            <div class="position-absolute bottom-0 end-0 m-2">
              <a id="${element.id}" href="#" class="btn btn-sm btn-warning rounded-circle add-card" title="Agregar al carrito">
                <i class="fa fa-cart-plus text-white"></i>
              </a>
            </div>
          </div>
          <div class="card-body text-center d-flex flex-column justify-content-between">
            <h5 class="card-title mb-1">${element.name}</h5>
            <p class="card-text small text-muted mb-2">${element.description}</p>
            <h6 class="fw-bold mb-0">$${element.price}</h6>
          </div>
        </div>
      </div>`;
    
    $('.product').prepend(large);
  });

  // Añadir efecto hover a las imágenes
  $('.product').on('mouseenter', 'img', function() {
    $(this).css('transform', 'scale(1.05)');
  }).on('mouseleave', 'img', function() {
    $(this).css('transform', 'scale(1)');
  });

} else {
  $('.no-product').css('display', 'initial');
}



/*
=======================
    Form Validation
=======================
*/

$('#validationName').on('input', function(){
    var name = $(this).val();
    if(name.length == 0){
        $(this).addClass('is-invalid').removeClass('is-valid');
    } else {
        $(this).addClass('is-valid').removeClass('is-invalid');
    }
});

$('#validationDescription').on('input', function(){
    var description = $(this).val();
    if(description.length < 10){
        $(this).addClass('is-invalid').removeClass('is-valid');
    } else {
        $(this).addClass('is-valid').removeClass('is-invalid');
    }
});

$('#validationURL').on('input', function(){
    if(/^(?:http(s)?:\/\/)?[\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.]+$/i.test($(this).val())){
        $(this).addClass('is-valid').removeClass('is-invalid');
    } else {
        $(this).addClass('is-invalid').removeClass('is-valid');
    } 
});

$('#validationPrice').on('input', function(){
    var price = $(this).val();
    if(parseFloat(price) <= 0 || price.length < 1){
        $(this).addClass('is-invalid').removeClass('is-valid');
    } else {
        $(this).addClass('is-valid').removeClass('is-invalid');
    }
});

$('#validationQuantity').on('input', function(){
    var quantity = $(this).val();
    if(parseInt(quantity) <= 0 || quantity.length < 1){
        $(this).addClass('is-invalid').removeClass('is-valid');
    } else {
        $(this).addClass('is-valid').removeClass('is-invalid');
    }
});

$('.custom-select').on('input', function(){
    var tag = $('.custom-select option:selected').text();
    if(tag === "Choose tag"){
        $(this).addClass('is-invalid').removeClass('is-valid');
    } else {
        $(this).addClass('is-valid').removeClass('is-invalid');
    }
});

$('#submit').on('click', function(){
    var name = $('#validationName').val();
    var description = $('#validationDescription').val();
    var tag = $('.custom-select option:selected').text();
    var price = $('#validationPrice').val();
    var quantity = $('#validationQuantity').val();
    var photo = $('#validationURL').val(); // CAMBIO AQUÍ
    var id;

    if(product.length === 0){
        id = 1001;
        window.localStorage.setItem("ID", id);
    }

    if(name.length > 0 && tag !== "Choose tag" && parseFloat(price) > 0 && parseInt(quantity) > 0 && description.length >= 10 && /^(?:http(s)?:\/\/)?[\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.]+$/i.test(photo)){

        id = parseInt(window.localStorage.getItem("ID")) + 1;
        window.localStorage.setItem("ID", id);

        product.push({id, name, description, photo, tag, price, quantity});
        window.localStorage.setItem('product', JSON.stringify(product));

        $('.no-product').css({'cssText': 'display: none !important'});
        var card = `
        <div class="col-lg-3 col-sm-6" style="border: 1px solid #ffc515;">
            <div class="product-item">
                <div class="pi-pic">
                    <div class="tag-sale">${tag}</div>
                    <img src="${photo}" alt="">
                    <div class="pi-links">
                        <a id="${id}" href="#" class="add-card">
                            <i class="fa fa-cart-plus" aria-hidden="true"></i>
                            <span>ADD TO CART</span>
                        </a>
                    </div>
                </div>
                <div class="pi-text">
                    <h6>$${price}</h6>
                    <a id="${id}" href="#?">${name}</a>
                </div>
            </div>
        </div>`;
        $('.product').prepend(card);

        location.reload();
        alertify.success('Product Added successfully!');
    } else {
        if(name.length === 0){
            $('#validationName').addClass('is-invalid').removeClass('is-valid');
        }
        if(description.length < 10){
            $('#validationDescription').addClass('is-invalid').removeClass('is-valid');
        }
        if(!/^(?:http(s)?:\/\/)?[\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.]+$/i.test(photo)){
            $('#validationURL').addClass('is-invalid').removeClass('is-valid');
        }
        if(parseFloat(price) <= 0){
            $('#validationPrice').addClass('is-invalid').removeClass('is-valid');
        }
        if(parseInt(quantity) <= 0){
            $('#validationQuantity').addClass('is-invalid').removeClass('is-valid');
        }
        if(tag === "Choose tag"){
            $('.custom-select').addClass('is-invalid').removeClass('is-valid');
        }
    }
});

$('#cancle').on('click', function(){
    $('.add-product').css("display", "none");
    $('.product-section').css('display', 'initial');
    $('.product-sectio').css('display', 'none');
    $('.cart-section').css('display', 'none');
    alertify.error('Cancelled!!');
});

$('#addnewproduct').on('click', function(){
    $('.add-product').css("display", "initial");
    $('.product-section').css('display', 'none');
    $('.product-sectio').css('display', 'none');
    $('.cart-section').css('display', 'none');
});
    

    /*------------------
		Accordions
	--------------------*/
	$('.panel-link').on('click', function (e) {
		$('.panel-link').removeClass('active');
		var $this = $(this);
		if (!$this.hasClass('active')) {
			$this.addClass('active');
		}
		e.preventDefault();
    });
    


    $('.pi-text').on('click', 'a', function(){
        var id = parseInt($(this).attr('id'));
        var prod = product.find(x => x.id == id);
        var isAvailable;
        if(parseInt(prod.quantity) >0 ){
            isAvailable='In Stock';
        }
        else{
            isAvailable='Out of Stock';
        }
        $('#single-product-row').remove();
        
        $('#single-product-col').append(`<div class="row" id="single-product-row" style="border: 1px solid #ffc515; padding:50px"><div class="col-lg-6"><div class="product-pic-zoom"><img class="product-big-img" src="${prod.URL}" alt="" style="width: 100%;"></div></div><div class="col-lg-6 product-details"><h2 class="p-title">${prod.name}</h2><h3 class="p-price">$${prod.price}</h3><h4 class="p-stock">Availablility: <span>${isAvailable}</span></h4><div class="quantity"><p>Quantity</p><div class="pro-qty"><input type="text" value="1" disabled></div></div><a id="${id}" href="#" class="site-btn site-btn-single">Add to cart</a><div id="accordion" class="accordion-area"><div class="panel"><div class="panel-header" id="headingOne"><button class="panel-link active" data-toggle="collapse" data-target="#collapse1" aria-expanded="true" aria-controls="collapse1">Description</button></div><div id="collapse1" class="collapse show" aria-labelledby="headingOne" data-parent="#accordion"><div class="panel-body">${prod.description}</div></div></div></div></div></div>`);
        
        
        
        $('.add-product').css("display", "none");
        $('.cart-section').css("display", "none");
        $('.product-section').css('display', 'none');
        $('.product-sectio').css('display', 'initial');

        $('.product-details').on('click','a', function(){
            var id = parseInt($(this).attr('id'));
        
        
            cart.forEach((element, index) => {
                if(parseInt(element.id) == id) {
                    cart[index].quantity = parseInt(cart[index].quantity)+1;
                    window.localStorage.setItem('cart', JSON.stringify(cart));
                    id =0;
                }
            });
            if(id!=0){
                cart.push({id: id, quantity: 1});
                window.localStorage.setItem('cart', JSON.stringify(cart));
            }
            var cartTotal = 0;
            cart.forEach((element, index) => {
                cartTotal += parseInt(cart[index].quantity);
            });
            $('#numItem').html(cartTotal);
        
            alertify.success('Product added to cart!!');
        
        
        });












    });


    $('.pi-links').on('click', 'a', function(){
        var id = parseInt($(this).attr('id'));

    

        cart.forEach((element, index) => {
            if(parseInt(element.id) == id) {
                cart[index].quantity = parseInt(cart[index].quantity)+1;
                window.localStorage.setItem('cart', JSON.stringify(cart));
                id =0;
            }
        });
        if(id!=0){
            cart.push({id: id, quantity: 1});
            window.localStorage.setItem('cart', JSON.stringify(cart));
        }
        var cartTotal = 0;
        cart.forEach((element, index) => {
            cartTotal += parseInt(cart[index].quantity);
        });
        $('#numItem').html(cartTotal);

        alertify.success('Product added to cart!!');


    });

    $('#cart-id').on('click', function(){


        $('#cart-table-body').empty();

        if(cart.length==0){
            var error='<tr><td><p>;( Cart is empty</p></td></tr>';
            $('#cart-table-body').prepend(error);
        }
        

        var total = 0;

        cart.forEach(element=>{


            var prod = product.find(x => x.id == element.id);
            var quantity = element.quantity;
            total+=quantity*prod.price;

            var cartProduct=`<tr id="cartProd${prod.id}"><td class="product-col"><img src="${prod.URL}" alt=""><div class="pc-title"><h4>${prod.name}</h4><p>$${prod.price}</p></div></td><td class="quy-col"><div class="quantity"><div class="pro-qty"><span id="${prod.id}" class="dec qtybtn">-</span><input id="${prod.id}num" type="number" value="${quantity}" disabled max="${prod.quantity}"><span id="${prod.id}" class="inc qtybtn">+</span></div></div></td><td class="total-col"><h4 id='total${prod.id}'>$${parseInt(prod.price)*quantity}</h4></td></tr>`;
            $('#cart-table-body').prepend(cartProduct);
            
        });

        $('#total').html(`$${total}`);


        var proQty = $('.pro-qty');
        proQty.on('click', '.qtybtn', function () {
            var $button = $(this);
            var oldValue = $button.parent().find('input').val();
            if ($button.hasClass('inc')) {
                var newVal = parseFloat(oldValue) + 1;
            } else {
                // Don't allow decrementing below zero
                if (oldValue > 0) {
                    var newVal = parseFloat(oldValue) - 1;
                }   
                else {
                    newVal = 0;
                }
            }
            $button.parent().find('input').val(newVal);
        });

        $('.pro-qty').on('click', '.qtybtn', function(){

            var id = $(this).attr('id');
            var idname= '#'+id+'num';
            

            var price;
            var qtity;
            
            product.forEach(element=>{
                if(element.id==id){
                    price=element.price;
                    qtity=element.quantity;
                }
            });

            var value = $(idname).val();

            if(parseInt(value)>parseInt(qtity)){
                $(this).parent().find('input').val(parseInt(qtity));
                alertify.error('Can not add more product out of stock!!');
                value = parseInt(value)-1;
            }

            

            

            var prevValue=parseInt($(`#total${id}`).text().substring(1, $(`#total${id}`).text().length));

            var presValue;
            


            cart.forEach((element, index) => {
                if(parseInt(element.id) == id) {
                    cart[index].quantity = parseInt(value);
                    presValue=parseInt(value)*parseInt(price);
                    if(parseInt(element.quantity) == 0) {
                        cart.splice(index, 1);
                        alertify.error('Product removed from cart!!');

                    }
                    window.localStorage.setItem('cart', JSON.stringify(cart));

                    
                    
                }
            });

            $(`#total${id}`).html(`$${presValue}`);
            var subtotal=parseInt($("#total").text().substring(1, $("#total").text().length));
            $('#total').html(`$${subtotal- (parseInt(prevValue)-presValue)}`);


            if(value==0){
                $(`#cartProd${id}`).css('display', 'none');
            }
            var cartTotal = 0;
            cart.forEach((element, index) => {
                cartTotal += parseInt(cart[index].quantity);
            });
            $('#numItem').html(cartTotal);

            if(cart.length==0){
                var error='<tr><td><p>;( Cart is empty</p></td></tr>';
                $('#cart-table-body').prepend(error);
            }
            
        });


        $('.add-product').css("display", "none");
        $('.cart-section').css("display", "initial");
        $('.product-section').css('display', 'none');
        $('.product-sectio').css('display', 'none');


    });



    