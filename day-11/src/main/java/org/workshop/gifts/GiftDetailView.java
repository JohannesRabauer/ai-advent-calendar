package org.workshop.gifts;

import com.vaadin.flow.component.html.H2;
import com.vaadin.flow.component.html.Paragraph;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.BeforeEnterEvent;
import com.vaadin.flow.router.BeforeEnterObserver;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;

@Route("gifts/:giftId")
@PageTitle("Gift")
public class GiftDetailView extends VerticalLayout implements BeforeEnterObserver {

    private final GiftService service;

    public GiftDetailView(GiftService service) {
        this.service = service;
    }

    @Override
    public void beforeEnter(BeforeEnterEvent event) {
        removeAll();
        String id = event.getRouteParameters().get("giftId").orElse("");
        service.findById(id).ifPresentOrElse(gift -> {
            add(new H2(gift.name()));
            add(new Paragraph("For " + gift.child() + ", leaves the workshop by " + gift.deadline()
                    + ", " + gift.weightGrams() + " g."));
        }, () -> add(new H2("No such gift")));
    }
}
