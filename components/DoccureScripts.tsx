'use client';

import { useEffect } from 'react';

const DoccureScripts = (): null => {

  useEffect(() => {

    // ✅ Sidebar Menu (Mobile)
    if (window.innerWidth <= 991) {
      document.querySelectorAll<HTMLAnchorElement>('.main-nav a').forEach(link => {
        link.addEventListener('click', function (e: Event) {
          const parent = this.parentElement;

          if (parent?.classList.contains('has-submenu')) {
            e.preventDefault();
          }

          if (!this.classList.contains('submenu')) {
            const parentUl = this.closest('ul');

            parentUl?.querySelectorAll('ul').forEach(ul => {
              (ul as HTMLElement).style.display = 'none';
            });

            parentUl?.querySelectorAll('a').forEach(a => {
              a.classList.remove('submenu');
            });

            const next = this.nextElementSibling as HTMLElement | null;
            if (next) next.style.display = 'block';

            this.classList.add('submenu');
          } else {
            this.classList.remove('submenu');
            const next = this.nextElementSibling as HTMLElement | null;
            if (next) next.style.display = 'none';
          }
        });
      });
    }

    // ✅ Textarea Count
    const review = document.getElementById('review_desc') as HTMLTextAreaElement | null;

    if (review) {
      review.addEventListener('input', function () {
        const maxLength = 100;
        const remaining = maxLength - this.value.length;

        const chars = document.getElementById('chars');
        if (chars) chars.innerText = remaining.toString();
      });
    }

    // ✅ Floating Labels
    document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.floating').forEach(input => {

      const toggle = (e: Event) => {
        const parent = input.closest('.form-focus');
        if (!parent) return;

        parent.classList.toggle(
          'focused',
          e.type === 'focus' || input.value.length > 0
        );
      };

      input.addEventListener('focus', toggle);
      input.addEventListener('blur', toggle);
      toggle(new Event('blur'));
    });

    // ✅ Sidebar Overlay
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);

    document.addEventListener('click', function (e: Event) {
      const target = e.target as HTMLElement;

      if (target.id === 'mobile_btn') {
        document.querySelector('.main-wrapper')?.classList.toggle('slide-nav');
        overlay.classList.toggle('opened');
        document.documentElement.classList.add('menu-opened');
      }

      if (
        target.classList.contains('sidebar-overlay') ||
        target.id === 'menu_close'
      ) {
        document.documentElement.classList.remove('menu-opened');
        overlay.classList.remove('opened');
        document.querySelector('.main-wrapper')?.classList.remove('slide-nav');
      }
    });

    // ✅ Add Hours
    document.addEventListener('click', function (e: Event) {
      const target = e.target as HTMLElement;

      if (target.closest('.trash')) {
        e.preventDefault();
        target.closest('.hours-cont')?.remove();
      }

      if (target.closest('.add-hours')) {
        e.preventDefault();

        const container = document.querySelector('.hours-info');
        if (!container) return;

        const html = `
          <div class="row form-row hours-cont">
            <div class="col-12 col-md-10">
              <div class="row form-row">
                <div class="col-12 col-md-6">
                  <div class="form-group">
                    <label>Start Time</label>
                    <select class="form-control">
                      <option>-</option>
                      <option>12.00 am</option>
                      <option>12.30 am</option>
                    </select>
                  </div>
                </div>
                <div class="col-12 col-md-6">
                  <div class="form-group">
                    <label>End Time</label>
                    <select class="form-control">
                      <option>-</option>
                      <option>12.00 am</option>
                      <option>12.30 am</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-12 col-md-2">
              <a href="#" class="btn btn-danger trash">Delete</a>
            </div>
          </div>
        `;

        container.insertAdjacentHTML('beforeend', html);
      }
    });

    // ✅ Content Height Fix
    const resizeContent = () => {
      const content = document.querySelector('.content') as HTMLElement | null;
      const header = document.querySelector('.header') as HTMLElement | null;
      const footer = document.querySelector('.footer') as HTMLElement | null;

      if (!content || !header || !footer) return;

      const height =
        window.innerHeight - header.offsetHeight - footer.offsetHeight;

      content.style.minHeight = `${height}px`;
    };

    resizeContent();
    window.addEventListener('resize', resizeContent);

  }, []);

  return null;
};

export default DoccureScripts;