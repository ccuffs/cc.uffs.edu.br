---
layout: hero
title: "Grade curricular"
permalink: /grade/
---

<noscript>
  <style>
    #grade-app .grade-panel[data-ppc="2025"] { display: block !important; }
  </style>
</noscript>

<div class="container" id="grade-app">
  <div class="row align-items-center pt-2 pt-lg-4 mb-3">
    <div class="col-12">
      <h1>Grade curricular</h1>
      <p class="lead">Bacharelado em Ciência da Computação, campus Chapecó. O PPC 2025 é o projeto vigente.</p>
    </div>
  </div>

  <div class="grade-filters" role="group" aria-label="Projeto pedagógico">
    {% for ppc in site.data.grade.ppcs %}
    <button type="button" class="grade-choice{% if ppc.current %} is-active{% endif %}" data-filter="ppc" data-value="{{ ppc.id }}" aria-pressed="{% if ppc.current %}true{% else %}false{% endif %}">
      {{ ppc.label }}
      {% if ppc.current %}<span class="grade-badge">Atual</span>{% endif %}
    </button>
    {% endfor %}
  </div>

  <div class="grade-filters" role="group" aria-label="Turno">
    <button type="button" class="grade-choice is-active" data-filter="turno" data-value="vespertino" aria-pressed="true">
      <img alt="" class="grade-choice-icon filter-black-to-yellow" src="{{ site.url }}/images/icons/sun.svg">
      Vespertino
      <span class="grade-choice-meta">8 semestres</span>
    </button>
    <button type="button" class="grade-choice" data-filter="turno" data-value="noturno" aria-pressed="false">
      <img alt="" class="grade-choice-icon filter-black-to-blue" src="{{ site.url }}/images/icons/moon.svg">
      Noturno
      <span class="grade-choice-meta">10 semestres</span>
    </button>
  </div>

  <p class="grade-pdfs">
    Baixar PDF:
    {% for ppc in site.data.grade.ppcs %}
    <a href="{{ ppc.pdf }}" download="{{ ppc.arquivo }}">{{ ppc.label }}{% if ppc.current %} (atual){% endif %}</a>{% unless forloop.last %} · {% endunless %}
    {% endfor %}
  </p>

  <noscript>
    <p>Os filtros dependem de JavaScript. Abaixo está o PPC atual, nos dois turnos. Os links acima baixam as três versões.</p>
  </noscript>

  {% for ppc in site.data.grade.ppcs %}
    {% for turno in ppc.turnos %}
    <section class="grade-panel" data-ppc="{{ ppc.id }}" data-turno="{{ turno.id }}"{% if ppc.current and turno.id == "vespertino" %} data-default{% endif %}>
      <div class="row align-items-center pt-2 mb-4">
        <div class="col-md-10">
          <h2>{{ turno.nome }}{% if ppc.current %} <span class="grade-badge">Atual</span>{% endif %}</h2>
          <p class="lead">{{ ppc.label }}. Duração mínima de {{ turno.semestres }} semestres.</p>
          <p>{{ ppc.ingressos }}. {{ ppc.ato }}, de {{ ppc.data }}. Carga horária total de {{ ppc.horas }} horas. {{ ppc.complemento }}</p>
          {% if ppc.nota %}<p>{{ ppc.nota }}</p>{% endif %}
          <p class="mt-4">
            <a class="btn btn-info" href="{{ ppc.pdf }}" download="{{ ppc.arquivo }}">Baixar PDF</a>
            <a class="grade-source" href="{{ ppc.fonte }}" target="_blank" rel="noopener noreferrer">Ver ato no boletim</a>
          </p>
        </div>
        <div class="col-md-2">
          {% if turno.id == "vespertino" %}
          <p><img alt="Sol" class="object-scale-down h-auto w-40 filter-black-to-yellow mx-auto d-block" src="{{ site.url }}/images/icons/sun.svg"></p>
          {% else %}
          <p><img alt="Lua" class="object-scale-down h-auto w-40 filter-black-to-blue mx-auto d-block" src="{{ site.url }}/images/icons/moon.svg"></p>
          {% endif %}
        </div>
      </div>

      <div class="table-responsive">
        <table class="table table-sm">
          <thead>
            <tr>
              <th>Fase</th>
              <th>Nº</th>
              <th>Código</th>
              <th>Componente curricular</th>
              <th>Horas</th>
              <th>Pré-requisitos</th>
            </tr>
          </thead>
          <tbody>
            {% for componente in turno.componentes %}
            <tr>
              <td>{{ componente.fase }}</td>
              <td>{{ componente.numero }}</td>
              <td>{% if componente.codigo.size > 0 %}{{ componente.codigo }}{% else %}&ndash;{% endif %}</td>
              <td>
                {{ componente.nome }}
                {% if componente.descricao %}<span class="grade-desc">{{ componente.descricao }}</span>{% endif %}
              </td>
              <td>{{ componente.horas }}</td>
              <td>{% if componente.pre.size > 0 %}{{ componente.pre }}{% else %}&ndash;{% endif %}</td>
            </tr>
            {% endfor %}
          </tbody>
        </table>
      </div>

      {% if ppc.optativas %}
      <h3>Componentes optativos previstos</h3>
      <p>A grade reserva cinco optativas. Esta lista é o catálogo do PPC, não a oferta de um semestre.</p>
      <div class="table-responsive">
        <table class="table table-sm">
          <thead>
            <tr>
              <th>Nº</th>
              <th>Código</th>
              <th>Componente curricular</th>
              <th>Horas</th>
              <th>Pré-requisitos</th>
            </tr>
          </thead>
          <tbody>
            {% for item in ppc.optativas %}
            <tr>
              <td>{{ item.numero }}</td>
              <td>{{ item.codigo }}</td>
              <td>
                {{ item.nome }}
                {% if item.nota %}<span class="grade-desc">{{ item.nota }}</span>{% endif %}
              </td>
              <td>{{ item.horas }}</td>
              <td>
                {% if turno.id == "vespertino" %}
                  {% if item.pre_vespertino.size > 0 %}{{ item.pre_vespertino }}{% else %}&ndash;{% endif %}
                {% else %}
                  {% if item.pre_noturno.size > 0 %}{{ item.pre_noturno }}{% else %}&ndash;{% endif %}
                {% endif %}
              </td>
            </tr>
            {% endfor %}
          </tbody>
        </table>
      </div>
      {% endif %}
    </section>
    {% endfor %}
  {% endfor %}
</div>

<script src="{{ '/js/grade.js' | relative_url }}"></script>
