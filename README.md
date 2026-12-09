# interactive-machine-learning-list

A collaborative list of interactive Machine Learning, Deep Learning and Statistics websites.
Started by [Piotr Migdał](https://p.migdal.pl/), but anyone is encouraged to contribute!
It is a static website with no build step:

* [p.migdal.pl/interactive-machine-learning-list/](https://p.migdal.pl/interactive-machine-learning-list/)

Feel invited to Pull Request other interactive visualizations (check [websites.yaml](https://github.com/stared/interactive-machine-learning-list/blob/master/websites.yaml))! :)

## What goes there?

Still I am thinking what is the best criterion.

For sure things that are front-end (i.e. JavaScript within browser).
For things using backend (when you can see solution, but it uses some PyTorch/TF/etc code on a server) I am still debating, but I lean on being more inclusive. In this context:

* make sure it has some didactic value (otherwise ALL services using ML would qualify)
* add `backend-dependent` in `uses`

Strong preference for open-source solutions (so people can reuse it and learn from code), though it is not a requirement. Though, mention repo and open source license only when it is directly relevant (vs additional materials such as exercises for a book, or Python algorithm).

## Other lists

* [Explorable Explanations](http://explorabl.es/)
* [Distill](https://distill.pub/)
* [Explained Visually](http://setosa.io/ev/)
* [Machine Learning Experiments with Google](https://experiments.withgoogle.com/experiments?tag=Machine%20Learning)

## Inspirations

Read [Explorable Explanations](http://worrydream.com/ExplorableExplanations/) by Bret Victor.

Inspirations for collecting and displaying content:

* [Science-based games - a collaborative list](https://github.com/stared/science-based-games-list) - a list I started (maybe I will turn it int something interactive as well)
* [Kaggle Past Solutions](http://ndres.me/kaggle-past-solutions/) - a searchable compilation of Kaggle past solutions
  * source: [EliotAndres/kaggle-past-solutions](https://github.com/EliotAndres/kaggle-past-solutions)
* [D3 Discovery](https://d3-discovery.net/) - finding D3 plugins with ease
  * source: [https://github.com/wbkd/d3-discovery](https://github.com/wbkd/d3-discovery)

## Retired demos

The original interactive demos are offline or redirect away from the demo. These references preserve the projects and their source material.

* [pix2pix: Image-to-Image Demo source](https://github.com/affinelayer/pix2pix-tensorflow)
* [SegNet paper](https://arxiv.org/abs/1511.00561) and [source](https://github.com/alexgkendall/caffe-segnet)
* [Caffe project documentation](https://caffe.berkeleyvision.org/)
* [LSTM Music Maker paper](https://arxiv.org/abs/1803.04439)
* [OMNI Draw paper](https://arxiv.org/abs/1803.03745)
* [Celeb Match paper](https://arxiv.org/abs/1803.04062)
* [Backpropagation in Google's current Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course/neural-networks/backpropagation)
* [Seedbank announcement](https://blog.tensorflow.org/2018/07/seedbank-discover-machine-learning.html)
* [Support Vector Machine Explorer source](https://github.com/plotly/dash-sample-apps/tree/main/apps/dash-svm)

## Design

Main layout and styling developed by [Jakub Fogel](https://github.com/fogelkuba)

## TO DO

(You are invited to constribute)

* Descriptions of sites
* Write-up in a different way
* Some sorting (alphabetical?)
* Share button
* Code refactoring :)
