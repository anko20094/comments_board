import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
    static targets = ["input", "indicator"]

    static DEBOUNCE_MS = 300

    onInput() {
        clearTimeout(this.timeout)
        this.timeout = setTimeout(() => {
            this.submitSearch()
        }, this.constructor.DEBOUNCE_MS)
    }

    submitSearch() {
        const query = this.inputTarget.value
        const url = new URL(window.location.href)
        url.searchParams.set("query", query)

        this.processLoading(url)
    }

    processLoading(url) {
        const frame = document.getElementById("comments_results")

        if (frame) {
            frame.addEventListener("turbo:before-fetch-request", () => {
                this.indicatorTarget.classList.remove("hidden")
            }, { once: true })

            frame.addEventListener("turbo:frame-load", () => {
                this.indicatorTarget.classList.add("hidden")
            }, { once: true })

            frame.src = url.toString()
        }
    }
}
