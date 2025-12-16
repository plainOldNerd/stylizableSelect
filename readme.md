# Stylizable Dropdown

## Motivation

A while ago, for whatever reason, I was wanting to style an <option> within
a <select>. I quickly found that I couldn't do it. Apparently, the <option>s
are OS-dependant.
I decided to see if I can basically create a <select> with stylizable <option>s
and thought it probably won't be too difficult.

Half way through I decided I'll try to do it without using getElementById(), 
since I was thinking that might be slow. There's a thing or two I've learned
about that, but I'll write more about that later.

## Things I've Learnt so Far

- <options>s are OS-dependant
- This should be obvious, but wasn't (though I haven't done much programming
while working in factories :P ). 
"read only" doesn't mean that you can't change any properties of the thing.
It only means that you can't assign a new object to that address!
- I already knew this, but had forgotten. While HTML uses "class", JavaScript
uses "className"!! Completely counter-intuitive!!
- Apparently, you don't need getElememntById(). You can just use the id itself!
For example, exampleId.className = "exampleClass" .
This is apparently considered bad practice, but it's possible.
- Apparently, getElementById() is not so slow.
On [this page](https://stackoverflow.com/questions/1716266/javascript-document-getelementbyid-slow-performance) Mike Blandford's response 
shows that in a decent browser getElementById() is not so slow.
Peter Bailey's response makes me glad that in this example I'm manipulating
classNames and not <style>s (for less browser redraws).

- Starting to think that when I wrote my website in React a long time ago,
it was / is the presence of many images and videos that made it slow! :P

## Things Yet to Implement

1. I need to put this inside a <form> and create a backend with a basic 
response, to make sure that this example can be fully functional!
2. Ultimately, I'd like to make this more dynamic. Basically, I want to create a
function that takes a JSON object and a <div> id, and turns the given <div> into
a dropdown box of such a fashion.

## Things Yet to Look Into

1. Given that, it seems, document.getElementById('exampleId') and simply 
exampleId are functionally the same (not considering scope), why is the latter
considered bad practice...?
2. Depending in the answer to the previous question (and so probably this one is
pointless), how can I define an onclick handler that accepts an event (it seems 
that "event" is a deprecated keyword)...?
If id's are really not so slow then addEventListener suffices perfectly finely.

