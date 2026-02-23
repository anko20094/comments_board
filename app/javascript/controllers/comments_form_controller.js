import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
    static targets = ["author", "content", "counter", "submit", "authorCounter", "errors"]

    static AUTHOR_MIN_LENGTH = 15
    static CONTENT_MAX_LENGTH = 250

    connect() {
        this.validate()
        this.element.addEventListener("formdata", this.appendSearchQuery.bind(this))

    }

    disconnect() {
        this.element.removeEventListener("formdata", this.appendSearchQuery.bind(this))
    }

    // when comment is created, we need to reapply query filter to comments
    appendSearchQuery(event) {
        const searchInput = document.querySelector('[data-comments-search-target="input"]')
        if (searchInput && searchInput.value.trim() !== "") {
            event.formData.append("query", searchInput.value.trim())
        }
    }

    validate() {
        this.updateAuthorUI()
        this.updateContentUI()
        this.updateSubmitButton()
    }

    updateAuthorUI() {
        if (!this.hasAuthorCounterTarget) return

        const length = this.authorTarget.value.length
        const isValid = length >= this.constructor.AUTHOR_MIN_LENGTH

        this.authorCounterTarget.textContent = `${length}/${this.constructor.AUTHOR_MIN_LENGTH}`

        this.authorCounterTarget.classList.toggle("text-red-500", !isValid && length > 0)
        this.authorCounterTarget.classList.toggle("text-green-600", isValid)
    }

    updateContentUI() {
        const length = this.contentTarget.value.length
        const isTooLong = length > this.constructor.CONTENT_MAX_LENGTH

        this.counterTarget.textContent = `${length}/${this.constructor.CONTENT_MAX_LENGTH}`
        this.counterTarget.classList.toggle("text-red-500", isTooLong)
    }

    updateSubmitButton() {
        const isAuthorValid = this.authorTarget.value.length >= this.constructor.AUTHOR_MIN_LENGTH
        const contentLen = this.contentTarget.value.length
        const isContentValid = contentLen > 0 && contentLen <= this.constructor.CONTENT_MAX_LENGTH

        this.submitTarget.disabled = !(isAuthorValid && isContentValid)
    }

    hideErrors() {
        if (this.hasErrorsTarget) {
            this.errorsTarget.classList.add("opacity-0", "transition-opacity")
            setTimeout(() => this.errorsTarget.classList.add("hidden"), 300)
        }
    }

    reset() {
        this.element.reset()
        this.validate()
        this.hideErrors()
    }
}
